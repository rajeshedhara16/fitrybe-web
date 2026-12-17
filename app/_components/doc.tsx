import type { ReactNode } from "react";

export type DocSection = { id: string; title: string; body: ReactNode };

/** The layout the support page and both legal pages share. */
export function Doc({
  title,
  lede,
  updated,
  sections,
}: {
  title: string;
  lede: ReactNode;
  updated?: string;
  sections: DocSection[];
}) {
  return (
    <article className="wrap doc">
      <h1>{title}</h1>
      <p className="doc-lede">{lede}</p>
      {updated && <p className="doc-date">Last updated {updated}</p>}
      <div className="doc-grid">
        <nav className="toc" aria-label="On this page">
          <ul>
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`}>{s.title}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="prose">
          {sections.map((s) => (
            <section id={s.id} key={s.id}>
              <h2>{s.title}</h2>
              {s.body}
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
