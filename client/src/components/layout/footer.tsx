import "@/pages/liv8-liquid.css";
export default function Footer(){
 return <footer className="lv-footer"><div className="lv-shell"><div className="lv-footer-inner">
 <div><a href="/" className="lv-brand" aria-label="LIV8 AI home"><span className="lv-brandmark" aria-hidden="true">8</span><span>LIV<em>8</em>AI</span></a><p style={{maxWidth:360,marginTop:14}}>AI systems, applications and managed teams designed around the way your business operates.</p><a href="mailto:contact@liv8ai.com">contact@liv8ai.com</a></div>
 <div><h3>Explore</h3><ul><li><a href="/#services">Services</a></li><li><a href="/ai-team">AI team demo</a></li><li><a href="/portfolio">Projects</a></li><li><a href="/built-in-minutes">Built in Minutes</a></li><li><a href="/launchpad">Founder’s Launchpad</a></li></ul></div>
 <div><h3>Connect</h3><ul><li><a href="/book-a-call">Book a call</a></li><li><a href="/support">Support</a></li><li><a href="/affiliate">Affiliate program</a></li><li><a href="https://liv8.pushlapgrowth.com/login" target="_blank" rel="noopener noreferrer">Affiliate login</a></li><li><a href="/launchpad/privacy">Launchpad privacy</a></li></ul></div>
 </div><div className="lv-footer-bottom">© {new Date().getFullYear()} LIV8 AI. All rights reserved.</div></div></footer>;
}
