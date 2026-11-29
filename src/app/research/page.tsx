import {research} from "@/content/catalogue";
import {StudyList} from "@/components/Academic";
import type {Metadata} from "next";
import {site} from "@/content/site";
export const metadata:Metadata={title:"Research | "+site.name,alternates:{canonical:site.url+"/research/"}};
export default function Research(){return <main id="main" className="frame inner"><p className="eyebrow">Scientific portfolio</p><h1>Research</h1><p className="intro">Medical image computing, trustworthy machine learning and biomedical AI. Each study includes its evaluation conditions, results and limitations.</p><section className="section"><StudyList items={research}/></section></main>}
