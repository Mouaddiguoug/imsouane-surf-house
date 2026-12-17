type Screen = { y: number; el: HTMLElement; h: number };

const isVisible = (el: Element) => {
  const style = getComputedStyle(el);
  return (
    style.display !== "none" &&
    style.position !== "fixed" &&
    style.position !== "absolute" &&
    el.getBoundingClientRect().height > 2 &&
    !/^(SCRIPT|STYLE|BR)$/.test(el.tagName)
  );
};

const box = (el: Element) => {
  const rect = el.getBoundingClientRect();
  return { top: rect.top + scrollY, bottom: rect.bottom + scrollY };
};

const height = (el: Element) => box(el).bottom - box(el).top;

const isStacked = (items: Element[]) =>
  items.every((el, i) => !i || box(el).top >= box(items[i - 1]).bottom - 6);

/** Splits an element into the largest blocks that fit on one screen. */
function collectBlocks(el: HTMLElement, max: number, out: HTMLElement[]) {
  if (height(el) <= max) {
    out.push(el);
    return;
  }
  const children = ([...el.children] as HTMLElement[]).filter(isVisible);
  const indivisible = /^(P|H1|H2|H3|H4|A|BUTTON|FIGURE|PICTURE|TABLE)$/.test(el.tagName);
  if (children.length && isStacked(children) && !indivisible) {
    children.forEach((child) => collectBlocks(child, max, out));
  } else {
    out.push(el);
  }
}

/** A heading must not be left alone at the bottom of a screen. */
const isHeading = (el: HTMLElement) =>
  /^H[1-4]$/.test(el.tagName) || /head|kick|eyebrow/.test(el.className) || height(el) < 48;

/**
 * Lays the page out as full screens and adds scroll-snap points.
 * Returns a cleanup function that puts the page back as it was.
 */
export function createSnapScroll() {
  const root = document.documentElement;
  const tallEnough = matchMedia("(min-height:500px)");
  let margins: [HTMLElement, string][] = [];
  let zoomed: HTMLElement[] = [];
  let points: HTMLElement[] = [];
  let screens: Screen[] = [];
  let width = 0;
  let timer: number | undefined;
  let hashTimer: number | undefined;
  let disposed = false;

  const screenAt = (y: number) =>
    screens.reduce((found, screen) => (screen.y <= y ? screen : found), screens[0]);

  function reset() {
    margins.forEach(([el, value]) => (el.style.marginTop = value));
    zoomed.forEach((el) => (el.style.zoom = ""));
    points.forEach((point) => point.remove());
    margins = [];
    zoomed = [];
    points = [];
    screens = [];
    document.body.style.paddingBottom = "";
    root.classList.remove("snap");
  }

  function measureViewport() {
    const probe = document.createElement("div");
    probe.style.cssText = "position:fixed;top:0;height:100svh;width:0;visibility:hidden";
    document.body.append(probe);
    const result = probe.offsetHeight || innerHeight;
    probe.remove();
    return result;
  }

  /** Space kept free at the bottom for the mobile booking bar. */
  function measureBottom() {
    const bar = document.querySelector<HTMLElement>(".mbook");
    if (!bar || innerWidth > 820) return 12;
    const css = bar.style.cssText;
    bar.style.cssText += ";display:block;visibility:hidden";
    const result = (bar.offsetHeight || 52) + 28;
    bar.style.cssText = css;
    return result;
  }

  function build() {
    const keep = screens.length ? screenAt(scrollY + 2).el : null;
    reset();
    width = innerWidth;
    if (!tallEnough.matches) return;
    root.classList.add("snap");

    const viewport = measureViewport();
    const top = document.querySelector<HTMLElement>(".hd")?.offsetHeight ?? 0;
    const bottom = measureBottom();
    const max = viewport - top - bottom;

    const roots: HTMLElement[] = [];
    document.querySelectorAll<HTMLElement>("main>*").forEach((el) => {
      if (el.classList.contains("hb")) roots.push(...([...el.children] as HTMLElement[]));
      else roots.push(el);
    });

    // On computers, a section slightly too tall is scaled down to fit one screen.
    if (innerWidth > 820) {
      roots.filter(isVisible).forEach((el) => {
        let zoom = 1;
        for (let i = 0; i < 3; i++) {
          const h = height(el);
          if (h <= max || (zoom * max) / h < 0.62) break;
          zoom = ((zoom * max) / h) * 0.995;
          el.style.zoom = String(zoom);
          if (i === 0) zoomed.push(el);
        }
      });
    }

    const groups: HTMLElement[][] = [];
    roots.filter(isVisible).forEach((section) => {
      const blocks: HTMLElement[] = [];
      if (section.id === "hero" && height(section) <= viewport - top) blocks.push(section);
      else collectBlocks(section, max, blocks);

      let group: HTMLElement[] = [];
      blocks.forEach((el) => {
        if (group.length && box(el).bottom - box(group[0]).top > max) {
          const last = group[group.length - 1];
          if (group.length > 1 && isHeading(last)) {
            group.pop();
            groups.push(group);
            group = [last];
          } else {
            groups.push(group);
            group = [];
          }
        }
        group.push(el);
      });
      if (group.length) groups.push(group);
    });
    const footer = document.querySelector<HTMLElement>("body>footer");
    if (footer) groups.push([footer]);

    // Centre each group on its screen by adjusting the first element's margin.
    let y = 0;
    groups.forEach((group) => {
      const first = group[0];
      const last = group[group.length - 1];
      const content = box(last).bottom - box(first).top;
      const offset = Math.max(0, (max - content) / 2);
      const target = y + top + offset;
      let saved = false;
      for (let i = 0; i < 4; i++) {
        const delta = target - box(first).top;
        if (Math.abs(delta) < 1) break;
        if (!saved) {
          margins.push([first, first.style.marginTop]);
          saved = true;
        }
        first.style.marginTop = `${parseFloat(getComputedStyle(first).marginTop) + delta}px`;
      }
      const start = Math.max(y, Math.round(box(first).top - top - offset));
      const h = Math.max(viewport, Math.round(box(last).bottom) - start + bottom);
      screens.push({ y: start, el: first, h });
      y = start + h;
    });

    screens.forEach((screen, i) => {
      const point = document.createElement("div");
      point.className = "snap-pt";
      point.setAttribute("aria-hidden", "true");
      point.style.top = `${screen.y}px`;
      point.style.height = `${(screens[i + 1]?.y ?? screen.y + screen.h) - screen.y}px`;
      document.body.append(point);
      points.push(point);
    });

    const last = screens[screens.length - 1];
    if (last) {
      const missing = last.y + last.h - root.scrollHeight;
      if (missing > 0) document.body.style.paddingBottom = `${missing}px`;
    }
    if (keep) {
      const same = screens.find((screen) => screen.el === keep);
      if (same) scrollTo(0, same.y);
    }
  }

  const rebuildSoon = (delay = 150) => {
    clearTimeout(timer);
    timer = window.setTimeout(build, delay);
  };

  const goTo = (el: Element) => {
    if (screens.length) scrollTo(0, screenAt(box(el).top + 1).y);
  };

  const goToHash = (hash: string, delay: number) => {
    const target = document.getElementById(hash.slice(1));
    if (target) hashTimer = window.setTimeout(() => goTo(target), delay);
  };

  const start = () => {
    build();
    if (location.hash) goToHash(location.hash, 60);
  };

  const onResize = () => {
    if (innerWidth !== width) rebuildSoon();
  };
  const onImageLoad = (event: Event) => {
    if ((event.target as Element).tagName === "IMG") rebuildSoon();
  };
  const onClick = (event: MouseEvent) => {
    const target = event.target as Element;
    const anchor = target.closest('a[href^="#"]');
    if (anchor && screens.length) goToHash(anchor.getAttribute("href")!, 30);
    else if (target.closest("main button,main summary,main [role=tab]")) rebuildSoon(450);
  };

  if (document.readyState === "complete") start();
  else window.addEventListener("load", start);
  document.fonts?.ready.then(() => {
    if (!disposed) rebuildSoon();
  });
  window.addEventListener("resize", onResize);
  document.addEventListener("load", onImageLoad, true);
  document.addEventListener("click", onClick);

  return () => {
    disposed = true;
    clearTimeout(timer);
    clearTimeout(hashTimer);
    window.removeEventListener("load", start);
    window.removeEventListener("resize", onResize);
    document.removeEventListener("load", onImageLoad, true);
    document.removeEventListener("click", onClick);
    reset();
  };
}
