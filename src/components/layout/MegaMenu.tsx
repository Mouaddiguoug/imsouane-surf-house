"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import { flushSync } from "react-dom";
import { Arrow } from "@/components/ui/links";
import type { MenuGroup } from "@/content/navigation";
import { cx } from "@/lib/cx";

type Props = {
  groups: MenuGroup[];
  label: string;
  /** Inner pages show a shorter menu with a larger base size. */
  compact: boolean;
  header: RefObject<HTMLElement | null>;
};

export function MegaMenu({ groups, label, compact, header }: Props) {
  const [openId, setOpenId] = useState<string | null>(null);
  const [answer, setAnswer] = useState<string | null>(null);
  const [fading, setFading] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const triggers = useRef(new Map<string, HTMLButtonElement>());
  const openTimer = useRef<number>(undefined);
  const closeTimer = useRef<number>(undefined);
  const answerTimer = useRef<number>(undefined);

  const show = useCallback((id: string | null) => {
    window.clearTimeout(answerTimer.current);
    setAnswer(null);
    setFading(false);
    setOpenId(id);
  }, []);

  /** Swaps the sentence on the right with a short fade. null restores the intro. */
  const say = (text: string | null) => {
    window.clearTimeout(answerTimer.current);
    if (text === answer) return setFading(false);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setAnswer(text);
    setFading(true);
    answerTimer.current = window.setTimeout(() => {
      setAnswer(text);
      setFading(false);
    }, 150);
  };

  // Leaving the whole header closes the panel after a short grace period.
  useEffect(() => {
    const el = header.current;
    if (!el) return;
    const leave = () => {
      window.clearTimeout(openTimer.current);
      closeTimer.current = window.setTimeout(() => show(null), 240);
    };
    const enter = () => window.clearTimeout(closeTimer.current);
    el.addEventListener("mouseleave", leave);
    el.addEventListener("mouseenter", enter);
    return () => {
      el.removeEventListener("mouseleave", leave);
      el.removeEventListener("mouseenter", enter);
      window.clearTimeout(openTimer.current);
      window.clearTimeout(closeTimer.current);
      window.clearTimeout(answerTimer.current);
    };
  }, [header, show]);

  useEffect(() => {
    if (!openId) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      show(null);
      triggers.current.get(openId)?.focus();
    };
    const onClick = (event: MouseEvent) => {
      if (!header.current?.contains(event.target as Node)) show(null);
    };
    const onResize = () => {
      if (window.innerWidth <= 720) show(null);
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
      window.removeEventListener("resize", onResize);
    };
  }, [openId, header, show]);

  return (
    <nav
      ref={nav}
      className="dn"
      aria-label={label}
      onBlur={(event) => {
        if (openId && !nav.current?.contains(event.relatedTarget)) show(null);
      }}
    >
      <ul className="nav" role="list">
        {groups.map((group) => {
          const open = openId === group.id;
          const panelId = `mm-${group.id}`;
          return (
            <li key={group.id}>
              <button
                ref={(el) => {
                  if (el) triggers.current.set(group.id, el);
                }}
                className="mm-t"
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onMouseEnter={() => {
                  window.clearTimeout(closeTimer.current);
                  window.clearTimeout(openTimer.current);
                  if (open) return;
                  openTimer.current = window.setTimeout(() => show(group.id), openId ? 0 : 140);
                }}
                onMouseLeave={() => window.clearTimeout(openTimer.current)}
                onClick={() => {
                  window.clearTimeout(openTimer.current);
                  show(open ? null : group.id);
                }}
                onKeyDown={(event) => {
                  if (event.key !== "ArrowDown") return;
                  event.preventDefault();
                  flushSync(() => show(group.id));
                  document.querySelector<HTMLElement>(`#${panelId} a`)?.focus();
                }}
              >
                {group.trigger}
              </button>
              <div
                className={cx("mm", compact && "mm-compact", open && "open")}
                id={panelId}
                inert={!open}
              >
                <div
                  className="mm-in"
                  onMouseLeave={() => say(null)}
                  onClick={(event) => {
                    if ((event.target as HTMLElement).closest("a")) show(null);
                  }}
                >
                  <div className="mm-a">
                    <p className="mm-h">{group.heading}</p>
                    <p className="mm-tag">{group.tagline}</p>
                    {group.overview && (
                      <Link className="lnk" href={group.overview.href}>
                        {group.overview.label}&nbsp;
                        <Arrow />
                      </Link>
                    )}
                  </div>
                  <div className="mm-cols">
                    {group.columns.map((column, c) => (
                      <div className="mm-c" key={c}>
                        {column.title && (
                          <Link className="mm-k" href={column.title.href}>
                            {column.title.label}
                          </Link>
                        )}
                        <ul role="list">
                          {column.links.map((link, i) => (
                            <li key={link.label}>
                              <Link
                                href={link.href}
                                aria-describedby={`mmd-${group.id}-${c}-${i}`}
                                onMouseEnter={() => say(link.answer)}
                                onFocus={() => say(link.answer)}
                              >
                                {link.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                  <div className="mm-r">
                    <p className="mm-ans" style={open && fading ? { opacity: 0 } : undefined}>
                      {(open && answer) || group.intro}
                    </p>
                    {group.conversion && (
                      <Link className="mm-conv" href={group.conversion.href}>
                        {group.conversion.label}&nbsp;
                        <Arrow />
                      </Link>
                    )}
                  </div>
                  {group.columns.map((column, c) =>
                    column.links.map((link, i) => (
                      <span className="vh" id={`mmd-${group.id}-${c}-${i}`} key={`${c}-${i}`}>
                        {link.answer}
                      </span>
                    )),
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
