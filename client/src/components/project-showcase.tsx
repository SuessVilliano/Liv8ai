import { ArrowUpRight, ArrowRight, Layers3 } from "lucide-react";
import type { Project } from "@/lib/project-catalog";
import type { CSSProperties, PointerEvent } from "react";

export function depthMove(e: PointerEvent<HTMLElement>) {
  if (e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const r = e.currentTarget.getBoundingClientRect();
  const x = (e.clientX-r.left)/r.width, y = (e.clientY-r.top)/r.height;
  const style = e.currentTarget.style;
  style.setProperty("--spot-x", (x*100)+"%");
  style.setProperty("--spot-y", (y*100)+"%");
  style.setProperty("--rx", ((.5-y)*5)+"deg");
  style.setProperty("--ry", ((x-.5)*6)+"deg");
}
export function depthReset(e: PointerEvent<HTMLElement>) {
  for (const key of ["--spot-x","--spot-y","--rx","--ry"]) e.currentTarget.style.removeProperty(key);
}
export function ProjectCard({project}: {project: Project}) {
  const external=project.href.startsWith("https://");
  return <article className="lv-glass lv-project lv-tilt" style={{"--project-accent":project.accent} as CSSProperties}
    onPointerMove={depthMove} onPointerLeave={depthReset}>
    <div className="lv-project-visual" aria-label="Illustrative project workflow">
      <div className="lv-project-grid" aria-hidden="true"/>
      <div className="lv-mini-title"><Layers3 size={15}/><span>{project.category}</span><span className="lv-mini-dot"/></div>
      <div className="lv-workflow">
        {project.workflow.map((word,i)=><div className="lv-workflow-part" key={word}><span>{word}</span>{i!==2&&<ArrowRight size={14} aria-hidden="true"/>}</div>)}
      </div>
      <span className="lv-visual-caption">Workflow overview</span>
    </div>
    <div className="lv-project-copy">
      <h3>{project.title}</h3><p>{project.description}</p>
      {project.access&&<small>{project.access}</small>}
      <a className="lv-project-link" href={project.href} target={external?"_blank":undefined} rel={external?"noopener noreferrer":undefined}>
        {external?"Visit project":"Explore experience"} <ArrowUpRight size={17}/><span className="sr-only">: {project.title}{external?" (opens in a new tab)":""}</span>
      </a>
    </div>
  </article>;
}
