export type Project = {
  id: string; title: string; category: "Business" | "Trading" | "Consumer" | "Creative";
  description: string; href: string; accent: string; workflow: [string,string,string]; featured?: boolean;
  access?: string;
};

// Public destinations checked against current production aliases or reachable public pages.
export const projects: Project[] = [
  {id:"trade-hybrid-pro",title:"Trade Hybrid Pro",category:"Trading",description:"A connected trading workspace for market research, charting, community and journaling.",href:"https://pro.tradehybrid.co",accent:"#64e6fc",workflow:["Market desk","Intelligence","Journal"],featured:true,access:"Account may be required"},
  {id:"smart-life",title:"Smart Life Brokers",category:"Business",description:"A digital insurance experience connecting coverage assessment, quoting and agent workflows.",href:"https://www.smartlifebrokers.com",accent:"#ff9a63",workflow:["Assess","Compare","Connect"],featured:true},
  {id:"hybrid-journal",title:"Hybrid Journal",category:"Trading",description:"A trader’s workspace for journaling, performance analysis and AI coaching.",href:"https://hybridjournal.co",accent:"#a5a3ff",workflow:["Trade history","Analyze","Coach"],featured:true},
  {id:"liv8-solar",title:"LIV8 Solar",category:"Consumer",description:"An energy consultation experience with qualification and solar savings tools.",href:"https://liv8solar.com",accent:"#f4cc68",workflow:["Calculate","Qualify","Consult"],featured:true},
  {id:"hybrid-funding",title:"Hybrid Funding",category:"Trading",description:"A digital experience for funding programs and trader onboarding.",href:"https://www.hybridfunding.co",accent:"#a995ff",workflow:["Explore","Choose","Onboard"]},
  {id:"trade-hybrid",title:"Trade Hybrid",category:"Trading",description:"The trading ecosystem’s public entry point for tools, education and community.",href:"https://www.tradehybrid.co",accent:"#7de6a6",workflow:["Discover","Learn","Connect"]},
  {id:"tcc",title:"TCC Credit Solutions",category:"Business",description:"A digital presence for credit services and customer engagement.",href:"https://www.tccreditsolutions.com",accent:"#70d8b0",workflow:["Explore","Inquire","Connect"]},
  {id:"liv8",title:"LIV8",category:"Consumer",description:"A connected brand experience spanning life, wealth, health and business.",href:"https://www.liv8.co",accent:"#68e5ee",workflow:["Discover","Explore","Elevate"]},
  {id:"jamaur",title:"Jamaur Johnson",category:"Creative",description:"A creator and founder’s digital universe, bringing ventures, music and books together.",href:"https://www.jamaurjohnson.com",accent:"#e4bc76",workflow:["Explore","Discover","Connect"]},
  {id:"built-in-minutes",title:"Built in Minutes",category:"Business",description:"See the LIV8 AI rapid application development approach.",href:"/built-in-minutes",accent:"#81b3ff",workflow:["Idea","Build","Launch"]},
  {id:"ai-team",title:"Managed AI Team Demo",category:"Business",description:"An interactive example of how a customer inquiry can become an appointment.",href:"/ai-team",accent:"#69f5d2",workflow:["Inquiry","Agent","Booking"]},
];

export const archivedProjects = [
  "PooPatrol Check","Hybrid Holdings","iCopy Trades","Trading Battles","Growth Pilot",
  "KP Designs","MSG Master","Plant Vybes","Wealth Wizard","MindFlow","Trade Pulse",
  "Kitchen Compass","AIVA Assistant","Signal Room","Bot Stack",
];
export const categories = ["All","Business","Trading","Consumer","Creative"] as const;
