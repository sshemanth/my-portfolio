import { site, hero, facts, path, publications, projects, themes, technology, education, contact, software, engineering, type LinkItem } from "@/content/site";
import { MetricChart } from "@/components/ui/MetricChart";
import { Bibtex } from "@/components/ui/Bibtex";
import { asset } from "@/lib/asset";

const sections = [
  ["overview", "Overview"], ["publications", "Publications"], ["path", "Research"],
  ["work", "Research projects"], ["software", "Research software"], ["engineering", "Engineering"], ["themes", "Research interests"],
  ["skills", "Expertise"], ["education", "Education"], ["contact", "Contact"],
];
function Links({items}: {items: LinkItem[]}) {
  return <div className="links">{items.map(l => <a key={l.href} href={l.href} target={l.external ? "_blank" : undefined} rel={l.external ? "noopener noreferrer" : undefined}>{l.label}{l.external && <span className="sr-only"> (opens in a new tab)</span>}</a>)}</div>;
}
export default function Page() {
  return <div className="shell">
    <a className="skip" href="#overview">Skip to content</a>
    <aside className="sidebar">
      <div className="identity"><a href="#overview" className="brand">{site.name}</a><p>{site.role}</p><p className="location">Sydney, Australia</p></div>
      <nav aria-label="Portfolio sections">{sections.map(([id,label]) => <a key={id} href={"#"+id}>{label}</a>)}</nav>
      <div className="sidebar-bottom"><a href={"mailto:"+site.email}>Email</a>{site.profiles.map(p => <a key={p.href} href={p.href} target="_blank" rel="noopener noreferrer">{p.label}</a>)}</div>
    </aside>
    <main>
      <section id="overview" className="intro">
        <p className="kicker">Research portfolio / Sydney, Australia</p>
        <h1>{site.name}</h1>
        <p className="subtitle">AI Researcher & Research Engineer</p>
        <p className="lead">{hero.work.lead}</p><p className="intro-copy">{hero.work.rest}</p><p className="affiliation">Master of Artificial Intelligence · University of Technology Sydney</p>
        <div className="intro-actions"><a className="primary" href="#publications">View publications</a><a className="secondary" href="#contact">Research collaboration</a></div>
        <dl className="results">{facts.map(f => <div key={f.value}><dt>{f.value}</dt><dd>{f.caption}</dd></div>)}</dl>
      </section>
      <section id="publications" className="section"><div className="section-heading"><span className="section-index">01</span><h2>Publications</h2></div>
        {publications.items.map(p => <article className="entry" key={p.title}><div className="meta">{p.venue} · {p.year}</div><h3>{p.title}</h3><p>{p.author}</p><div className="publication-links"><Links items={p.links}/><Bibtex entry={p.bibtex}/></div></article>)}
      </section>
      <section id="path" className="section"><div className="section-heading"><span className="section-index">02</span><h2>Research programme</h2></div><p className="section-description">{path.heading}. {path.intro}</p>
        {path.steps.map(s => <article className="entry" key={s.id} id={s.id}><div className="meta">{s.kind.join(" · ")}{s.status ? " · "+s.status : ""}</div><h3>{s.title}</h3>{s.body.map(b => <p key={b}>{b}</p>)}{s.charts.length > 0 && <details className="evidence"><summary>Experimental results</summary>{s.charts.map(c => <MetricChart key={c.title} chart={c}/>)}</details>}{s.figure && <p className="small">{s.figure.caption} <a href={asset(s.figure.src+"-1600.jpg")} target="_blank" rel="noopener noreferrer">Research framework</a></p>}{s.note && <p className="note">{s.note}</p>}{s.open && <div className="finding"><strong>Limitations and next steps</strong><p>{s.open}</p></div>}<Links items={s.links}/></article>)}
      </section>
      <section id="work" className="section"><div className="section-heading"><span className="section-index">03</span><h2>Selected research</h2></div>{projects.items.map(p => <article className="entry" key={p.title}><div className="meta">{p.context} · {p.year}</div><h3>{p.title}</h3><p className="question">{p.question}</p><p>{p.body}</p>{p.charts.length > 0 && <details className="evidence"><summary>Experimental results</summary>{p.charts.map(c => <MetricChart key={c.title} chart={c}/>)}</details>}{p.miniFacts.length>0 && <dl className="project-facts">{p.miniFacts.map(f => <div key={f.value}><dt>{f.value}</dt><dd>{f.caption}</dd></div>)}</dl>}{p.finding && <div className="finding"><strong>Key finding</strong><p>{p.finding}</p></div>}{p.note && <p className="note">{p.note}</p>}<Links items={p.links}/></article>)}</section>
      <section id="software" className="section"><div className="section-heading"><span className="section-index">04</span><h2>Research software</h2></div><div className="feature-grid">{software.map(p => <article className="feature" key={p.title}><div className="meta">{p.category}</div><h3>{p.title}</h3><p>{p.description}</p><p className="note">{p.detail}</p><Links items={p.links}/></article>)}</div></section>
      <section id="engineering" className="section"><div className="section-heading"><span className="section-index">05</span><h2>Engineering &amp; applied AI</h2></div><div className="feature-grid">{engineering.map(p => <article className="feature" key={p.title}><div className="meta">{p.category}</div><h3>{p.title}</h3><p>{p.description}</p><p className="note">{p.detail}</p><Links items={p.links}/></article>)}</div></section>
      <section id="themes" className="section"><div className="section-heading"><span className="section-index">06</span><h2>Research interests</h2></div><div className="interests">{themes.items.map(t => <article key={t.title}><h3>{t.title}</h3><p>{t.body}</p></article>)}</div></section>
      <section id="skills" className="section"><div className="section-heading"><span className="section-index">07</span><h2>Technical expertise</h2></div><dl className="expertise">{technology.groups.map(g => <div key={g.title}><dt>{g.title}</dt><dd><ul className="skills-list">{g.items.map(item => <li key={item}>{item}</li>)}</ul></dd></div>)}</dl></section>
      <section id="education" className="section"><div className="section-heading"><span className="section-index">08</span><h2>Education</h2></div>{education.items.map(e => <article className="entry" key={e.title}><div className="meta">{e.years}</div><h3>{e.title}</h3><p>{e.detail}</p></article>)}</section>
      <section id="contact" className="section"><div className="section-heading"><span className="section-index">09</span><h2>{contact.heading}</h2></div><p>{contact.body}</p><div className="links"><a href={"mailto:"+site.email}>{site.email}</a>{site.profiles.map(p => <a key={p.href} href={p.href} target="_blank" rel="noopener noreferrer">{p.label}</a>)}</div></section>
      <footer>{site.footer} · {site.year}</footer>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@type":"Person",name:site.name,jobTitle:site.role,email:"mailto:"+site.email,sameAs:site.profiles.map(p=>p.href)}).replace(/</g,"\\u003c")}}/>
    </main>
  </div>;
}
