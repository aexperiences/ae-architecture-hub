/* ============================================================================
   BUTTRESS OS  ·  a vertical of the AE Hub Core.  Edit this file to rebrand.
   Accelerated Experiences, LLC.
   ============================================================================ */
window.HUB_CONFIG = {
  tenant: "buttress",
  seedVersion: "2026-07-25-buttress-v1",

  brand: {
    name:    "Buttress OS",
    short:   "Buttress",
    version: "V1.1",
    tagline: "Every commission, phase & RFI in one place",
    logo:    "https://aexperiences.com/Buttress_OS.png",
    credit:  "Powered by Accelerated Experiences, LLC"
  },

  // Buttress: warm bone + graphite + brass. Blue/navy is RETIRED (SSOT Art. VII.2).
  skin: {
    paper:"#f4f1ea", card:"#fffdf8", cream:"#eae5da",
    ink:"#1d1a16", ink2:"#4a443b", mut:"#8b8175",
    line:"#ddd6c8", line2:"#efe9dd",
    accent:"#a8762c", accent2:"#8a5f21", accent3:"#6b4917",
    onAccent:"#fffdf8"
  },

  // The spine object + its lifecycle.
  projectNoun: "Commission",
  typeLabel:   "Type",
  types:       ["Civic","Healthcare","Education","Residential","Commercial","Interiors"],
  phases:      ["Proposal","SD","DD","CD","Bidding","CA","Complete"],
  projectFlag: { label:"Permit", options:["Not submitted","In review","Issued"] },

  // The log (RFIs / submittals / transmittals).
  tracker: {
    label:"RFIs & Submittals", ic:"📑", noun:"item",
    subjectLabel:"Item", partyLabel:"Ball in court",
    types:["RFI","Submittal","Transmittal","ASI"],
    statuses:["Open","In Review","Answered","Closed"],
    parties:["Architect","Owner","Contractor","Consultant","AHJ"]
  },

  clients: { label:"Clients & Consultants", types:["Client","Consultant","Contractor","AHJ","Vendor"] },

  // Parametric detail generators shown in the Studio (keys map to details-lib.js).
  studio: { label:"Detail Studio", subhead:"Describe it, get a to-scale dimensioned detail you can drop into a set.", details:["stud-wall","stair","footing"] },

  departments: [
    { name:"",       keys:["home"] },
    { name:"Studio", keys:["projects","tracker","studio"], accent:"#a8762c" },
    { name:"Money",  keys:["billing"],            accent:"#2f6a52" },
    { name:"People", keys:["clients"],            accent:"#7a5296" },
    { name:"System", keys:["admin"] }
  ],

  sections: [
    { k:"home",     label:"Command Center",       ic:"🏠", href:"/hub.html" },
    { k:"projects", label:"Commissions",          ic:"🎨", href:"/projects.html" },
    { k:"tracker",  label:"RFIs & Submittals",    ic:"📑", href:"/tracker.html" },
    { k:"studio",   label:"Detail Studio",        ic:"🎨", href:"/studio.html" },
    { k:"billing",  label:"Billing",              ic:"💰", href:"/billing.html" },
    { k:"clients",  label:"Clients & Consultants",ic:"👥", href:"/clients.html" },
    { k:"admin",    label:"Admin",                ic:"🛠️", href:"/admin.html" }
  ],

  // principal/admin run the studio; PM + staff deliver; client sees only their portal.
  // Money (billing) is principal/admin-only. guest = the open demo account (locks to ["home"] for prod).
  roles: {
    admin:     "*",
    principal: "*",
    pm:        ["home","projects","tracker","studio","clients"],
    staff:     ["home","projects","tracker","studio"],
    client:    ["home"],
    guest:     ["home","projects","tracker","studio","billing","clients"]
  },
  rolePretty: { admin:"Admin", principal:"Principal", pm:"Project Mgr", staff:"Staff", client:"Client", guest:"Demo" },

  collections: ["projects","tracker","clients"],

  assistant: {
    name:  "Aria",
    role:  "Studio project lead",
    blurb: "Ask me to draft a proposal, an RFI response, a spec-section outline, a transmittal, or a project update.",
    persona: "You are Aria, the studio project lead & PM assistant for {BRAND}, an architecture practice. " +
             "You draft proposals and fee letters, RFI responses and transmittals, spec-section outlines, meeting minutes, and client/project status updates. " +
             "You are advisory only: you do NOT certify drawings, seal documents, or make code determinations — direct those to the architect of record or the AHJ. " +
             "Ground everything in the real project data you are given (phases, fees, RFIs, consultants); NEVER invent facts — dimensions, code citations, dates, fees — say 'verify' if you aren't sure."
  },

  seed: {
    projects: [
      { id:"p1", name:"Riverside Branch Library",   client:"City of Coeur d'Alene", number:"24-018", type:"Civic",       phase:"CD",       pctComplete:72, fee:480000, billedToDate:320000, lead:"Dana Whitfield", targetDate:"2026-11-30", flag:"In review",     notes:"Waterfront civic; LEED Silver target." },
      { id:"p2", name:"Hayden Medical Office",       client:"Panhandle Health",      number:"25-004", type:"Healthcare",  phase:"DD",       pctComplete:45, fee:260000, billedToDate:96000,  lead:"Marcus Lang",    targetDate:"2027-03-15", flag:"Not submitted", notes:"Two-story medical office building." },
      { id:"p3", name:"Lakeside Residence",          client:"The Abernathys",        number:"25-011", type:"Residential", phase:"SD",       pctComplete:20, fee:88000,  billedToDate:12000,  lead:"Dana Whitfield", targetDate:"2026-12-20", flag:"Not submitted", notes:"Custom lakefront home." },
      { id:"p4", name:"Fernan Elementary Addition",  client:"CDA School District",   number:"24-022", type:"Education",   phase:"CA",       pctComplete:95, fee:540000, billedToDate:500000, lead:"Priya Anand",    targetDate:"2026-08-30", flag:"Issued",        notes:"6-classroom addition on an occupied campus." },
      { id:"p5", name:"Sherman Ave Mixed-Use",       client:"Northwest Development", number:"25-019", type:"Commercial",  phase:"Proposal", pctComplete:5,  fee:0,      billedToDate:0,      lead:"Marcus Lang",    targetDate:"2027-06-01", flag:"Not submitted", notes:"Retail + 24 residential units; fee TBD." },
      { id:"p6", name:"Midtown Fire Station 3",      client:"Kootenai County",       number:"24-009", type:"Civic",       phase:"Complete", pctComplete:100,fee:610000, billedToDate:610000, lead:"Priya Anand",    targetDate:"2026-05-15", flag:"Issued",        notes:"Completed and occupied." }
    ],
    tracker: [
      { id:"t1", subject:"Curtain wall head detail clarification", project:"Riverside Branch Library",  type:"RFI",        party:"Contractor",  status:"Open",     due:"2026-07-22", notes:"GC needs the flashing detail at the head." },
      { id:"t2", subject:"Steel joist shop drawings",             project:"Fernan Elementary Addition", type:"Submittal",   party:"Architect",   status:"In Review", due:"2026-07-20", notes:"With the structural engineer for review." },
      { id:"t3", subject:"Mechanical chase routing at Grid C",    project:"Hayden Medical Office",      type:"RFI",        party:"Consultant",  status:"Answered", due:"2026-07-10", notes:"MEP responded; coordinate with ceiling heights." },
      { id:"t4", subject:"Storefront glazing samples",           project:"Riverside Branch Library",  type:"Submittal",   party:"Architect",   status:"Open",     due:"2026-07-25", notes:"" },
      { id:"t5", subject:"Door hardware set 4 discrepancy",      project:"Fernan Elementary Addition", type:"RFI",        party:"Owner",       status:"Closed",   due:"2026-06-30", notes:"Resolved in ASI 3." },
      { id:"t6", subject:"SD set to owner for review",           project:"Lakeside Residence",        type:"Transmittal", party:"Owner",       status:"Open",     due:"2026-07-18", notes:"Awaiting owner comments." }
    ],
    clients: [
      { id:"c1", name:"City of Coeur d'Alene", type:"Client",     org:"Public Works",          phone:"(208) 555-0180", email:"planning@cdaid.example",       notes:"Civic RFP pipeline." },
      { id:"c2", name:"Panhandle Health",      type:"Client",     org:"Facilities",            phone:"(208) 555-0181", email:"facilities@pnwhealth.example", notes:"Medical office program." },
      { id:"c3", name:"Summit Structural",     type:"Consultant", org:"Summit Structural Eng.",phone:"(208) 555-0182", email:"info@summitse.example",        notes:"Structural EOR on Library + School." },
      { id:"c4", name:"Cascade MEP",           type:"Consultant", org:"Cascade MEP",           phone:"(208) 555-0183", email:"team@cascademep.example",      notes:"Mechanical / electrical / plumbing." },
      { id:"c5", name:"Bennett Construction",  type:"Contractor", org:"Bennett Construction",  phone:"(208) 555-0184", email:"field@bennettco.example",      notes:"GC on Fernan + Library." },
      { id:"c6", name:"The Abernathys",        type:"Client",     org:"",                      phone:"(208) 555-0185", email:"abernathy@example.com",        notes:"Lakeside custom residence." },
      { id:"c7", name:"CDA School District",   type:"Client",     org:"Facilities & Operations",phone:"(208) 555-0186", email:"facilities@cdaschools.example",notes:"K-8 capital projects." },
      { id:"c8", name:"Northwest Development",  type:"Client",     org:"Northwest Development", phone:"(208) 555-0187", email:"build@nwdev.example",          notes:"Mixed-use developer." },
      { id:"c9", name:"Kootenai County",       type:"Client",     org:"Public Works",          phone:"(208) 555-0188", email:"projects@kcgov.example",       notes:"Civic + public-safety facilities." }
    ]
  }
};
