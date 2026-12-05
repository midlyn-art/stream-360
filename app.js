const items = [
 {id:1,title:"L'horizon rouge",category:"Films",year:"2026",kind:"Film • Démo",desc:"Un récit original de démonstration pour présenter les fiches du catalogue.",c1:"#7d1d34",c2:"#17101e"},
 {id:2,title:"Code silencieux",category:"Séries",year:"2026",kind:"Série • Démo",desc:"Une série fictive autour du mystère, de la technologie et des choix.",c1:"#174052",c2:"#10121d"},
 {id:3,title:"Les étoiles d'Okap",category:"Animés",year:"2026",kind:"Animé • Démo",desc:"Une aventure animée fictive inspirée par les rêves et la découverte.",c1:"#4b286f",c2:"#171126"},
 {id:4,title:"Planète vivante",category:"Documentaires",year:"2026",kind:"Documentaire • Démo",desc:"Un aperçu de la nature et des écosystèmes de notre planète.",c1:"#285b48",c2:"#101e1a"},
 {id:5,title:"Au rythme du jeu",category:"Gaming",year:"2026",kind:"Gaming • Démo",desc:"Un espace de démonstration consacré à l'univers du jeu vidéo.",c1:"#74421c",c2:"#1d1511"},
 {id:6,title:"Scène ouverte",category:"Musique",year:"2026",kind:"Musique • Démo",desc:"Une vitrine fictive pour découvrir des ambiances et artistes.",c1:"#71334e",c2:"#1b111a"}
];
let activeCategory = "Tous";
let query = "";
const grid = document.getElementById("contentGrid");
const empty = document.getElementById("emptyState");
const count = document.getElementById("resultCount");
function render(){
 const filtered = items.filter(x => (activeCategory==="Tous" || x.category===activeCategory) && (x.title+" "+x.category+" "+x.desc).toLowerCase().includes(query.toLowerCase()));
 grid.innerHTML = filtered.map(x => `<article class="content-card"><div class="card-art" style="--c1:${x.c1};--c2:${x.c2}"><span class="card-tag">${x.category.toUpperCase()}</span><strong>${x.title}</strong></div><div class="card-body"><div class="card-meta"><span>${x.kind}</span><span>${x.year}</span></div><h3>${x.title}</h3><p>${x.desc}</p><div class="card-actions"><button class="details-btn" data-details="${x.id}">En savoir plus →</button><button class="favorite-btn ${isSaved(x.id)?"saved":""}" data-fav="${x.id}" aria-label="Ajouter aux favoris">${isSaved(x.id)?"♥":"♡"}</button></div></div></article>`).join("");
 empty.hidden = filtered.length>0;
 count.textContent = `${filtered.length} contenu${filtered.length>1?"s":""} de démonstration`;
 document.querySelectorAll("[data-category]").forEach(b=>b.classList.toggle("active",b.dataset.category===activeCategory));
 document.querySelectorAll(".cat-chip").forEach(b=>b.classList.toggle("selected",b.dataset.category===activeCategory));
}
function isSaved(id){try{return JSON.parse(localStorage.getItem("stream360-favs")||"[]").includes(id)}catch(e){return false}}
function setCategory(c){activeCategory=c;render();document.getElementById("catalogue").scrollIntoView({behavior:"smooth"})}
document.addEventListener("click",e=>{
 const cat=e.target.closest("[data-category]");if(cat){setCategory(cat.dataset.category);return}
 const fav=e.target.closest("[data-fav]");if(fav){let a=[];try{a=JSON.parse(localStorage.getItem("stream360-favs")||"[]")}catch(e){};const id=Number(fav.dataset.fav);a=a.includes(id)?a.filter(v=>v!==id):[...a,id];localStorage.setItem("stream360-favs",JSON.stringify(a));render();return}
 const detail=e.target.closest("[data-details]");if(detail){const x=items.find(v=>v.id===Number(detail.dataset.details));showInfo(x.title,`${x.desc} Cette fiche est un exemple : aucun flux vidéo ni droit de diffusion n'est fourni dans cette maquette.`)}
});
document.getElementById("searchToggle").onclick=()=>{document.getElementById("searchPanel").classList.toggle("open");document.getElementById("searchInput").focus()};
document.getElementById("searchInput").addEventListener("input",e=>{query=e.target.value;render()});
document.getElementById("loginOpen").onclick=()=>document.getElementById("loginDialog").showModal();
document.getElementById("menuToggle").onclick=()=>document.querySelector(".desktop-nav").classList.toggle("open");
document.getElementById("exploreBtn").onclick=()=>document.getElementById("catalogue").scrollIntoView({behavior:"smooth"});
document.getElementById("plansBtn").onclick=()=>document.getElementById("abonnements").scrollIntoView({behavior:"smooth"});
document.getElementById("notifyBtn").onclick=()=>showInfo("Abonnements","Les formules, les prix et les paiements NatCash/MonCash seront configurés après validation des conditions marchandes et des intégrations officielles.");
function showInfo(title,txt){document.getElementById("infoTitle").textContent=title;document.getElementById("infoText").textContent=txt;document.getElementById("infoDialog").showModal()}
render();