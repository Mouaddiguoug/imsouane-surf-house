import Link from "next/link";
import { site } from "@/content/site";
import { homePath, type Locale } from "@/lib/i18n";

export function Footer({ locale }: { locale: Locale }) {
  const { footer } = site[locale];
  return (
    <footer>
      <div className="cols">
        <div>
          <p className="brand">
            <Link href={homePath(locale)}>Imsouane Surf House</Link>
          </p>
          <p style={{ marginTop: 12 }}>
            {footer.place}
            <br />
            <a href="https://wa.me/212688144646" rel="noopener">
              WhatsApp +212 688 144 646
            </a>
          </p>
        </div>
        {footer.columns.map((column) => (
          <div key={column.title}>
            <h2 className="fh">{column.title}</h2>
            <ul>
              {column.links.map((link) => (
                <li key={link.label}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="legal">
        <span>{footer.legal}</span>
      </div>
    </footer>
  );
}
