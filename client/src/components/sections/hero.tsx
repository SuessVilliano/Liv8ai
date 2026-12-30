import { useState } from "react";
import { ArrowRight, ArrowUpRight, Bot, CalendarCheck, MessageSquare, Workflow, Play, CheckCircle2 } from "lucide-react";
import { depthMove, depthReset } from "@/components/project-showcase";
const stages=[
  {name:"Capture",icon:MessageSquare,title:"A customer makes a request",description:"Capture an inquiry from chat, voice or a connected lead form.",result:"New inquiry captured"},
  {name:"Coordinate",icon:Bot,title:"The AI team takes action",description:"An agent reviews the request, applies business rules and prepares the next action.",result:"Follow-up prepared"},
  {name:"Complete",icon:CalendarCheck,title:"The next step is booked",description:"A scheduling workflow coordinates the appointment and keeps the team informed.",result:"Booking workflow ready"},
];
export default function Hero(){
  const [step,setStep]=useState(0);
  const active=stages[step];
  return <section id="home" className="lv-hero">
    <div className="lv-ambient" aria-hidden="true"><i/><i/><i/></div>
    <div className="lv-shell lv-hero-inner">
      <div className="lv-hero-copy">
        <p className="lv-kicker"><span className="lv-status-dot"/> AI systems built around your business</p>
        <h1>Build smarter.<br/><span className="lv-gradient">Operate better.</span></h1>
        <p className="lv-hero-lead">Custom apps, connected business operating systems and managed AI teams that turn everyday work into automated workflows.</p>
        <div className="lv-actions"><a className="lv-button lv-primary" href="/book-a-call">Book a strategy call <ArrowRight size={19}/></a><a className="lv-button lv-secondary" href="/portfolio">Explore our work <ArrowUpRight size={18}/></a></div>
        <a className="lv-textlink lv-video" href="https://www.youtube.com/watch?v=4fqOCqEk6u4" target="_blank" rel="noopener noreferrer"><Play size={16}/> Watch our original build demo</a>
      </div>
      <div className="lv-hero-visual lv-glass lv-tilt" onPointerMove={depthMove} onPointerLeave={depthReset}>
        <div className="lv-windowbar"><span><Workflow size={18}/> LIV8 Intelligence</span><span className="lv-demo-label">Interactive example</span></div>
        <div className="lv-orb-stage" aria-hidden="true"><div className="lv-ring lv-ring-1"/><div className="lv-ring lv-ring-2"/><div className="lv-ring lv-ring-3"/><div className="lv-orb"><div className="lv-orb-inner">8</div></div><span className="lv-orb-label lv-orb-left">CRM</span><span className="lv-orb-label lv-orb-right">Voice & chat</span><span className="lv-orb-label lv-orb-bottom">Workflows</span></div>
        <div className="lv-steps" role="group" aria-label="Workflow example stages">{stages.map((s,i)=><button key={s.name} type="button" aria-pressed={step===i} onClick={()=>setStep(i)}><s.icon size={19}/>{s.name}</button>)}</div>
        <div className="lv-stage-result" aria-live="polite" key={active.name}><div><h2>{active.title}</h2><p>{active.description}</p></div><div className="lv-result"><CheckCircle2 size={17}/>{active.result}</div></div>
        <a href="/ai-team" className="lv-textlink">Try the full AI team demo <ArrowRight size={16}/></a>
      </div>
    </div>
  </section>;
}
