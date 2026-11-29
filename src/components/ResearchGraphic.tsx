// Original schematic illustrations; not patient images or measured experimental data.
export function ResearchGraphic({kind="hero"}:{kind?:string}){
 const brain=kind==="hero"||kind==="brain-metastasis"||kind==="primus"||kind==="conformal-segmentation";
 const molecule=kind==="trust-admet"; const ecg=kind==="ecg-explainability";
 const nodes=[[52,76],[108,36],[166,76],[108,114],[224,40],[282,78],[224,116],[340,40],[398,78],[340,116]];
 return <svg className="research-graphic" viewBox="0 0 440 220" fill="none" aria-hidden="true" focusable="false">
 <defs><pattern id={"grid-"+kind} width="22" height="22" patternUnits="userSpaceOnUse"><path d="M22 0H0V22" stroke="currentColor" strokeOpacity=".10"/></pattern></defs>
 <rect width="440" height="220" fill={"url(#grid-"+kind+")"}/>
 {brain?<g transform="translate(220 110)">
 {[0,1,2].map(i=><g key={i} transform={"translate("+((i-1)*72)+" "+((1-i)*24)+")"} opacity={i===1?1:.4}><path d="M0 -70 C-31 -82 -64 -51 -65 -14 C-78 21 -45 66 0 72 C45 66 78 21 65 -14 C64 -51 31 -82 0 -70Z" fill="#b6dbe4" fillOpacity=".12" stroke="#b6dbe4" strokeWidth="1.5"/><path d="M0 -62V63 M-12 -56C-46 -45 -21 -19 -49 -8 S-47 35 -15 48 M12 -56C46 -45 21 -19 49 -8 S47 35 15 48" stroke="#b6dbe4" strokeOpacity=".65"/><path d="M-22 -26Q-7 -43 9 -19Q20 -4 3 10Q-20 18 -22 -26Z" fill="#f4bf78" fillOpacity=".8" stroke="#ffd8a4"/><circle cx="24" cy="29" r="12" stroke="#69d5c8" strokeWidth="2" strokeDasharray="3 3"/></g>)}
 <path d="M-155 0H155 M0 -100V100" stroke="#b6dbe4" strokeOpacity=".22" strokeDasharray="4 6"/>
 </g>:molecule?<g transform="translate(0 32)">{[[0,1],[0,3],[1,2],[2,3],[2,4],[4,5],[5,6],[6,2],[5,7],[7,8],[8,9],[9,5]].map(([a,b],i)=><path key={i} d={"M"+nodes[a].join(" ")+"L"+nodes[b].join(" ")} stroke="#c1a6f6" strokeWidth="2"/>)}{nodes.map(([x,y],i)=><circle key={i} cx={x} cy={y} r={i%3===0?12:7} fill={i%3===0?"#dfc9ff":"#9273cf"} stroke="#f4eaff" strokeWidth="1.5"/>)}</g>:ecg?<g><path d="M15 120H65L75 107L86 120H110L120 150L132 42L143 162L155 120H180L194 100L210 120H245L258 145L270 51L282 158L296 120H325L338 103L354 120H425" stroke="#64dac8" strokeWidth="3" strokeLinejoin="round"/><rect x="110" y="24" width="46" height="160" rx="4" fill="#64dac8" fillOpacity=".09"/><rect x="245" y="24" width="50" height="160" rx="4" fill="#64dac8" fillOpacity=".09"/></g>:<g>{[0,1,2,3].map(i=><g key={i} transform={"translate("+(45+i*105)+" 56)"}><rect width="72" height="108" rx="8" stroke="#aed5f8" strokeWidth="1.5" fill="#aed5f8" fillOpacity=".1"/>{[0,1,2].map(j=><path key={j} d={"M14 "+(25+j*26)+"H58"} stroke="#aed5f8" strokeOpacity=".8"/>)}{i<3&&<path d="M72 54H105M98 48L105 54L98 60" stroke="#e4bc78" strokeWidth="2"/>}</g>)}</g>}
 </svg>
}
