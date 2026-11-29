import Link from "next/link";
import {site,publications,software,contact} from "@/content/site";
import {research} from "@/content/catalogue";
import {Links,StudyList} from "@/components/Academic";
import {Bibtex} from "@/components/ui/Bibtex";
export default function Home(){return <main id="main" className="frame">
<section className="hero"><p className="eyebrow">University of Technology Sydney · Australia</p><h1>{site.name}</h1><p className="subtitle">Trustworthy AI &amp; Medical Image Computing</p><p className="intro">I investigate how machine learning can remain reliable when clinical data, institutions and patient populations change. My work spans medical image segmentation, weak supervision, uncertainty quantification and explainability.</p><div className="actions"><Link className="button" href="/research/">Explore research</Link><Link className="button secondary" href="/cv/">Academic CV</Link></div><div className="links"><a href={"mailto:"+site.email}>Email</a>{site.profiles.map(p=><a key={p.href} href={p.href}>{p.label}</a>)}</div></section>
<section className="section"><div className="section-head"><h2>Selected research</h2><Link href="/research/">All research ↗</Link></div><StudyList items={[research[0],research[4],research[3],research[5]]}/></section>
<section className="section" id="publications"><div className="section-head"><h2>Publications</h2><span className="meta">Conference proceedings</span></div>{publications.items.map(p=><article className="publication" key={p.title}><p className="meta">{p.venue}</p><h3>{p.title}</h3><p>{p.author} · {p.year}</p><Links items={[{label:"Paper PDF",href:"https://papers.miccai.org/miccai-2026-sat/paper/BraTS_METS_008.pdf",external:true},...p.links]}/><Bibtex entry={p.bibtex}/></article>)}</section>
<section className="section"><h2>Research software</h2><div className="grid">{software.map(p=><article key={p.title}><p className="meta">{p.category}</p><h3>{p.title}</h3><p>{p.description}</p><Links items={p.links}/></article>)}</div></section>
<section className="section"><h2>Research milestones</h2><dl className="timeline"><div><dt>2026</dt><dd>MICCAI BraTS-METS publication and archived TRUST-ADMET and AF-ECG-XAI software.</dd></div><div><dt>2025–2027 (expected)</dt><dd>Master of Artificial Intelligence, University of Technology Sydney.</dd></div></dl></section>
<section className="section" id="contact"><h2>{contact.heading}</h2><p>{contact.body}</p><a className="contact-link" href={"mailto:"+site.email}>{site.email}</a></section>
</main>}
