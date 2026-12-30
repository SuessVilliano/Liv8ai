import { useState } from "react";
import { Menu, X, Sun, Moon, ArrowUpRight } from "lucide-react";
import { useTheme } from "@/hooks/use-theme";
import "@/pages/liv8-liquid.css";

const navLinks=[
 {label:"Services",href:"/#services"},
 {label:"AI Team",href:"/ai-team"},
 {label:"Projects",href:"/portfolio"},
 {label:"Built in Minutes",href:"/built-in-minutes"},
 {label:"Launchpad",href:"/launchpad"},
 {label:"Support",href:"/support"},
];
export default function Navbar(){
 const [open,setOpen]=useState(false);
 const {theme,toggleTheme}=useTheme();
 return <nav className="lv-nav" aria-label="Main navigation"><div className="lv-nav-row">
 <a href="/" className="lv-brand" aria-label="LIV8 AI home"><span className="lv-brandmark" aria-hidden="true">8</span><span>LIV<em>8</em>AI</span></a>
 <div className="lv-nav-links">{navLinks.map(l=><a key={l.href} href={l.href}>{l.label}</a>)}</div>
 <div className="lv-nav-actions">
 <button className="lv-theme" type="button" aria-label={theme==="dark"?"Switch to light mode":"Switch to dark mode"} onClick={toggleTheme}>{theme==="dark"?<Sun size={17}/>:<Moon size={17}/>}</button>
 <a className="lv-nav-cta" href="/book-a-call">Let's talk <ArrowUpRight size={15}/></a>
 <button className="lv-menu-toggle" type="button" aria-label={open?"Close navigation":"Open navigation"} aria-expanded={open} aria-controls="lv-mobile-menu" onClick={()=>setOpen(v=>!v)}>{open?<X size={19}/>:<Menu size={19}/>}</button>
 </div></div>
 {open&&<div className="lv-mobile-menu" id="lv-mobile-menu">{navLinks.map(l=><a key={l.href} href={l.href} onClick={()=>setOpen(false)}>{l.label}</a>)}<a href="/affiliate">Affiliate program</a><a href="https://liv8.pushlapgrowth.com/login" target="_blank" rel="noopener noreferrer">Affiliate login</a></div>}
 </nav>;
}
