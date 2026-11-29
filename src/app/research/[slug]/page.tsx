import {ResearchGraphic} from "@/components/ResearchGraphic";
import {studies} from "@/content/catalogue";
import {site} from "@/content/site";
import {Links} from "@/components/Academic";
import {MetricChart} from "@/components/ui/MetricChart";
import Link from "next/link";
import {notFound} from "next/navigation";
import type {Metadata} from "next";
type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return studies.map(p=>({slug:p.slug}))}
export async function generateMetadata({params}:Props):Promise<Metadata>{const {slug}=await params;const p=studies.find(x=>x.slug===slug);return p?{title:p.title+" | "+site.name,description:p.summary,alternates:{canonical:site.url+"/research/"+slug+"/"}}:{}}
export default async function Detail({params}:Props){const {slug}=await params;const p=studies.find(x=>x.slug===slug);if(!p)notFound();return <main id="main" className="frame inner"><Link className="back" href="/research/">← Research index</Link><p className="eyebrow">{p.category}</p><h1>{p.title}</h1><p className="intro">{p.summary}</p><p className="highlight">{p.outcome}</p><Links items={p.links}/><figure className={"detail-art art-"+p.slug}><ResearchGraphic kind={p.slug}/><figcaption>Conceptual illustration · not experimental data</figcaption></figure><section className="section"><h2>Approach</h2>{p.body.map(t=><p className="paragraph" key={t}>{t}</p>)}</section>{p.charts.length>0&&<section className="section"><h2>Experimental evidence</h2>{p.charts.map(c=><MetricChart key={c.title} chart={c}/>)}</section>}<section className="section"><h2>Interpretation &amp; limitations</h2>{p.notes.map(t=><p className="paragraph" key={t}>{t}</p>)}</section><section className="section"><h2>Methods &amp; technologies</h2><p>{p.methods.join(" · ")}</p></section></main>}
