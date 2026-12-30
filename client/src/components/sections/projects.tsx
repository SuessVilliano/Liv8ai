import { ArrowRight } from "lucide-react";
import { projects } from "@/lib/project-catalog";
import { ProjectCard } from "@/components/project-showcase";
export default function Projects() {
  return <section id="projects" className="lv-section">
    <div className="lv-shell">
      <div className="lv-section-head"><div><p className="lv-kicker">Selected work</p><h2>Ideas, made operational.</h2><p>Explore real projects across industries, from public experiences to connected business systems.</p></div>
      <a className="lv-button lv-secondary" href="/portfolio">Explore all projects <ArrowRight size={18}/></a></div>
      <div className="lv-project-grid-cards">{projects.filter(p=>p.featured).map(project=><ProjectCard key={project.id} project={project}/>)}</div>
    </div>
  </section>;
}
