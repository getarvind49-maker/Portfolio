import Link from "next/link";
import site from "../../../content/site.json";

export default function PublicationsPage() {
  const pubs = (site.sections || []).find((s) => s.id === "publications") || {};
  const items = Array.isArray(pubs.items) ? pubs.items : [];

  return (
    <div className="site">
      <header className="nav">
        <div className="wrap nav-inner">
          <Link href="/" className="brand">
            {site.profile.name}
          </Link>
          <nav className="nav-links" aria-label="Sections">
            {(site.sections || []).filter((s) => s.visible !== false).map((s) => (
              <Link key={s.id} href={"#" + s.id}>
                {s.title}
              </Link>
            ))}
            <Link href="/publications" passHref legacyBehavior>
              <a>Publications</a>
            </Link>
          </nav>
        </div>
      </header>
      <div className="page">
        <section className="section">
          <div className="wrap">
            <h1>Publications</h1>
            {pubs.body && <p>{pubs.body}</p>}
            <ul className="plist">
              {items.map((it, i) => (
                <li key={i}>
                  <div>
                    <strong>{it.link ? <Link href={it.link}>{it.title}</Link> : it.title}</strong>
                    {it.subtitle && <div className="muted">{it.subtitle}</div>}
                  </div>
                  {it.year && <span className="year">{it.year}</span>}
                </li>
              ))}
            </ul>
          </div>
        </section>
        <footer className="footer">
          <div className="wrap">
            © {new Date().getFullYear()} {site.profile.name}
            {site.meta?.footer ? " · " + site.meta.footer : ""}
          </div>
        </footer>
      </div>
    </div>
  );
}
