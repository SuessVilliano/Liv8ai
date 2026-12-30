import { useState } from "react";
import { Search, ArrowLeft, ArrowRight } from "lucide-react";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import { projects, archivedProjects, categories } from "@/lib/project-catalog";
import { ProjectCard } from "@/components/project-showcase";
import "./liv8-liquid.css";

export default function Portfolio(){
  const [category,setCategory]=useState<typeof categories[number]>("All");
  const [query,setQuery]=useState("");
  const filtered=projects.filter(p=>(category==="All"||p.category===category)&&[p.title,p.category,p.description,...p.workflow].join(" ").toLowerCase().includes(query.trim().toLowerCase()));
  return <div className="lv-site"><Navbar/><main className="lv-portfolio lv-shell">
    <a className="lv-textlink" href="/"><ArrowLeft size={16}/> Back to LIV8 AI</a>
    <header className="lv-portfolio-header"><p className="lv-kicker">LIV8 AI / Portfolio</p><h1>Explore our<br/><span className="lv-gradient">build universe.</span></h1><p>See the work, explore the workflows, and open projects directly. Some platforms require an account.</p></header>
    <div className="lv-filterbar lv-glass">
      <div className="lv-filters" role="group" aria-label="Filter projects">{categories.map(c=><button key={c} aria-pressed={category===c} onClick={()=>setCategory(c)}>{c}</button>)}</div>
      <label className="lv-search"><Search size={18}/><input type="search" placeholder="Search projects" aria-label="Search projects" value={query} onChange={e=>setQuery(e.target.value)}/></label>
    </div>
    <p className="lv-resultcount" aria-live="polite">{filtered.length} {filtered.length===1?"project":"projects"}</p>
    <div className="lv-project-grid-cards">{filtered.map(project=><ProjectCard key={project.id} project={project}/>)}</div>
    {!filtered.length&&<div className="lv-glass lv-empty"><h2>No matching projects</h2><p>Try a different search or explore all categories.</p><button className="lv-button lv-secondary" onClick={()=>{setCategory("All");setQuery("");}}>Reset filters</button></div>}
    <details className="lv-glass lv-archive"><summary>Earlier project examples</summary><p>These links are not currently verified for public access. They are retained as an archive rather than displaying blank or broken previews.</p><ul>{archivedProjects.map(name=><li key={name}>{name}</li>)}</ul></details>
    <aside className="lv-glass lv-wide-cta"><div><h2>What should we build next?</h2><p>Let’s turn your business idea into a working system.</p></div><a href="/book-a-call" className="lv-button lv-primary">Book a strategy call <ArrowRight size={18}/></a></aside>
  </main><Footer/></div>;
}
