const CLASSES = [6,7,8,9,10,11,12];
const CLASS_TONES = {6:"tone-6",7:"tone-7",8:"tone-8",9:"tone-9",10:"tone-10",11:"tone-11",12:"tone-12"};
let MATERIALS = [];
const grid = document.getElementById("homeClassGrid");
const recent = document.getElementById("recentMaterials");
const resources = document.getElementById("classResources");
let selectedClass = 6;
let selectedFilter = "all";
function classHref(n){return "#class-"+n}
function showClass(n){selectedClass=n;selectedFilter="all";document.getElementById("classTitle").textContent="Class "+n+" Study Materials";document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));document.getElementById("classPage").classList.add("active");document.querySelectorAll(".nav-link").forEach(a=>a.classList.toggle("active",a.dataset.page===String(n)));document.querySelectorAll(".filter-button").forEach(b=>b.classList.toggle("active",b.dataset.filter==="all"));document.getElementById("resourceSearch").value="";renderResources();window.scrollTo({top:0,behavior:"smooth"});document.getElementById("mainNav").classList.remove("open")}
function showHome(){document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));document.getElementById("home").classList.add("active");document.querySelectorAll(".nav-link").forEach(a=>a.classList.toggle("active",a.dataset.page==="home"));window.scrollTo({top:0,behavior:"smooth"});document.getElementById("mainNav").classList.remove("open")}
function showContact(){document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));document.getElementById("contact").classList.add("active");document.querySelectorAll(".nav-link").forEach(a=>a.classList.toggle("active",a.dataset.page==="contact"));window.scrollTo({top:0,behavior:"smooth"});document.getElementById("mainNav").classList.remove("open")}
function materialCard(item){const isVideo=item.type==="video";const safeUrl=item.url||"#";return '<article class="resource-card"><span class="resource-type">'+(isVideo?"VIDEO LESSON":"PDF MATERIAL")+' • CLASS '+item.class+'</span><h3>'+escapeHtml(item.title)+'</h3><p>'+(escapeHtml(item.subject||"Study Material"))+(item.description?" · "+escapeHtml(item.description):"")+'</p><div class="resource-action"><a href="'+safeUrl+'" target="_blank" rel="noopener">'+(isVideo?"Watch video →":"Open PDF →")+'</a></div></article>'}
function escapeHtml(value){return String(value||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function renderResources(){const query=document.getElementById("resourceSearch").value.toLowerCase();const list=MATERIALS.filter(m=>Number(m.class)===selectedClass&&(selectedFilter==="all"||m.type===selectedFilter)&&[m.title,m.subject,m.description].join(" ").toLowerCase().includes(query));resources.innerHTML=list.length?list.map(materialCard).join(""):'<div class="empty-state">Study materials for this class will appear here soon.</div>'}
function renderHome(){grid.innerHTML=CLASSES.map(n=>'<a class="class-card '+CLASS_TONES[n]+'" href="'+classHref(n)+'" data-class="'+n+'"><span class="class-number">'+n+'th</span><span class="class-label">Study Materials</span><span class="class-arrow">↗</span></a>').join("");const latest=[...MATERIALS].sort((a,b)=>(b.date||"").localeCompare(a.date||"")).slice(0,21);recent.innerHTML=CLASSES.map(n=>{const items=latest.filter(m=>Number(m.class)===n);return '<div class="recent-group"><h3>Class '+n+'</h3>'+(items.length?'<ul>'+items.map(m=>'<li><a href="'+(m.url||"#")+'" target="_blank" rel="noopener">'+escapeHtml(m.title)+'</a> <small>('+m.type+')</small></li>').join("")+'</ul>':'<p class="muted">New materials coming soon.</p>')+'<p><a href="'+classHref(n)+'">View all Class '+n+' materials →</a></p></div>'}).join("")}
document.addEventListener("click",e=>{const link=e.target.closest("[data-class]");if(link){e.preventDefault();showClass(Number(link.dataset.class));return}const nav=e.target.closest(".nav-link");if(nav){e.preventDefault();const p=nav.dataset.page;if(p==="home")showHome();else if(p==="contact")showContact();else showClass(Number(p))}});
document.querySelectorAll(".filter-button").forEach(b=>b.addEventListener("click",()=>{selectedFilter=b.dataset.filter;document.querySelectorAll(".filter-button").forEach(x=>x.classList.toggle("active",x===b));renderResources()}));
document.getElementById("resourceSearch").addEventListener("input",renderResources);
document.getElementById("menuToggle").addEventListener("click",()=>{const nav=document.getElementById("mainNav");const open=nav.classList.toggle("open");document.getElementById("menuToggle").setAttribute("aria-expanded",String(open))});
document.getElementById("year").textContent=new Date().getFullYear();
// Load the latest materials directly, bypassing browser cache.
(async function loadLatestMaterials(){
  try {
    const response = await fetch("resources.js?refresh=" + Date.now(), { cache: "no-store" });
    if (!response.ok) throw new Error("Could not load resources.js (" + response.status + ")");
    const source = await response.text();
    const match = source.match(/window\\.WTS_MATERIALS\\s*=\\s*(\\[[\\s\\S]*?\\])\\s*;/);
    if (!match) throw new Error("Materials list format was not recognised.");
    const parsed = JSON.parse(match[1]);
    MATERIALS = Array.isArray(parsed) ? parsed : [];
    renderHome();
    if (document.getElementById("classPage").classList.contains("active")) renderResources();
    console.log("WTS materials loaded:", MATERIALS.length);
  } catch (error) { console.error("WTS materials could not be loaded:", error); }
})();
