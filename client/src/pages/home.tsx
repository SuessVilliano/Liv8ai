import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import Hero from "@/components/sections/hero";
import Projects from "@/components/sections/projects";
import { ArrowRight, Bot, Workflow, Layers3, Radio, Sparkles, Code2, Users, CalendarCheck, ShieldCheck } from "lucide-react";
import { depthMove, depthReset } from "@/components/project-showcase";
import "./liv8-liquid.css";

const offerings=[
 {icon:Bot,title:"Managed AI teams",description:"Delegate lead response, appointment coordination, routine follow-up and customer support to role-based AI agents.",link:"/ai-team",action:"Meet the AI team"},
 {icon:Layers3,title:"Business operating systems",description:"Connect your CRM, dashboards, knowledge, workflows and tools in one coordinated workspace.",link:"/portfolio",action:"Explore our builds"},
 {icon:Radio,title:"Voice & chat agents",description:"Design conversational experiences for your website, incoming requests and customer communication.",link:"/book-a-call",action:"Plan your agents"},
 {icon:Code2,title:"Custom apps & integrations",description:"Prototype and build purpose-specific applications, integrations and intelligent tools for your operations.",link:"/built-in-minutes",action:"Built in Minutes"},
];
const approach=[
 {icon:Users,title:"Discover",description:"Map your business, your desired outcomes and the repetitive work slowing you down."},
 {icon:Workflow,title:"Build",description:"Design, connect and test the app, agents and workflows around your existing tools."},
 {icon:ShieldCheck,title:"Operate",description:"Deploy, verify and refine the system with clear ownership and human oversight."}
];
export default function Home() {
  return <div className="lv-site"><Navbar/><main>
    <Hero/>
    <section id="services" className="lv-section"><div className="lv-shell">
      <div className="lv-section-head"><div><p className="lv-kicker">What we do</p><h2>From idea to infrastructure.</h2><p>Practical AI and custom software designed around the work your business needs done.</p></div></div>
      <div className="lv-offering-grid">{offerings.map(o=><article key={o.title} className="lv-glass lv-service lv-tilt" onPointerMove={depthMove} onPointerLeave={depthReset}><div className="lv-icon"><o.icon size={25}/></div><h3>{o.title}</h3><p>{o.description}</p><a className="lv-textlink" href={o.link}>{o.action} <ArrowRight size={17}/></a></article>)}</div>
      </div></section>
    <Projects/>
    <section id="about" className="lv-section"><div className="lv-shell">
      <div className="lv-section-head"><div><p className="lv-kicker">How we work</p><h2>One system. Built for you.</h2><p>From consultation to creation, with deployment and ongoing improvement in mind.</p></div></div>
      <div className="lv-approach">{approach.map((s,i)=><article className="lv-glass lv-service" key={s.title}><div className="lv-icon"><s.icon size={25}/></div><h3>{i+1}. {s.title}</h3><p>{s.description}</p></article>)}</div>
    </div></section>
    <section className="lv-section lv-lanes"><div className="lv-shell lv-lane-grid">
      <article className="lv-glass lv-lane"><Sparkles size={28}/><h2>Founder’s Launchpad</h2><p>Build your offer, follow practical tutorials, take the seven-day challenge and track your next milestone.</p><a className="lv-button lv-secondary" href="/launchpad">Explore Launchpad <ArrowRight size={18}/></a></article>
      <article className="lv-glass lv-lane"><Users size={28}/><h2>Partner with LIV8 AI</h2><p>Connect your network with AI services and explore the affiliate program.</p><a className="lv-button lv-secondary" href="/affiliate">View partner program <ArrowRight size={18}/></a></article>
    </div></section>
    <section id="contact" className="lv-section"><div className="lv-shell"><div className="lv-glass lv-contact"><div className="lv-icon"><CalendarCheck size={30}/></div><h2>Let’s build what your<br/>business needs next.</h2><p>Tell us what you want to automate, connect or create. We’ll start with a strategy conversation.</p><div className="lv-actions"><a className="lv-button lv-primary" href="/book-a-call">Book your consultation <ArrowRight size={19}/></a><a className="lv-button lv-secondary" href="/support">Get support</a></div><a className="lv-textlink" href="mailto:contact@liv8ai.com">contact@liv8ai.com</a></div></div></section>
  </main><Footer/></div>;
}
