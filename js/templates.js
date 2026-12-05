/* Template data — add a new object to TEMPLATES and it appears everywhere.
   A new "cat" value automatically creates a new filter chip.
   demo: path to a built demo, or null (shows a "demo coming soon" state). */
const TEMPLATES = [
  {id:"WD001",name:"Royal Wedding",cat:"Wedding",desc:"Burgundy and gold, with a full schedule and RSVP.",a:"#5b1428",b:"#c9a45c",demo:"https://neel-vidhi-wedding.vercel.app/",order:1},
  {id:"BD001",name:"Pastel Birthday",cat:"Birthday",desc:"Soft pink party page with countdown and location.",a:"#f3b6c8",b:"#fff3f6",demo:null,order:2},
  {id:"EN001",name:"Ivory Engagement",cat:"Engagement",desc:"Ivory and champagne, built around your story.",a:"#e8dcc4",b:"#fbf7ee",demo:null,order:3},
  {id:"BS001",name:"Lavender Baby Shower",cat:"Baby Shower",desc:"Gentle lavender page with gift and venue details.",a:"#9b8bd0",b:"#f1eefb",demo:null,order:4},
  {id:"AN001",name:"Floral Anniversary",cat:"Anniversary",desc:"Floral green with a photo timeline of your years.",a:"#2f5d46",b:"#dcebd8",demo:null,order:5},
  {id:"NC001",name:"Little Blessings",cat:"Naming Ceremony",desc:"Warm peach page for a naming ceremony.",a:"#e59a6f",b:"#fde8d8",demo:null,order:6},
  {id:"HW001",name:"Open Door Housewarming",cat:"Housewarming",desc:"Welcome guests to your new home with a map and timings.",a:"#3b6e6a",b:"#e3f1ee",demo:null,order:7},
  {id:"GR001",name:"Class of Gold",cat:"Graduation",desc:"Celebrate a degree with a photo wall and party details.",a:"#1f2a52",b:"#e0b84a",demo:null,order:8},
  {id:"WD002",name:"Minimal Wedding",cat:"Wedding",desc:"Quiet monochrome layout for modern couples.",a:"#1a1a1a",b:"#e9e9e9",demo:null,order:9},
  {id:"WD003",name:"Traditional Wedding",cat:"Wedding",desc:"Traditional Indian colours for multi-day ceremonies.",a:"#b3261e",b:"#f4b400",demo:null,order:10},
  {id:"BD002",name:"Midnight Birthday",cat:"Birthday",desc:"Bold dark theme for milestone birthdays.",a:"#101828",b:"#356dff",demo:null,order:11},
  {id:"PR001",name:"The Big Question",cat:"Proposal",desc:"A private page that builds up to your question.",a:"#7a2e4d",b:"#f2c6d3",demo:null,order:12},
  {id:"HL001",name:"Haldi Sunshine",cat:"Haldi & Mehendi",desc:"Marigold yellows for pre-wedding rituals.",a:"#e0a800",b:"#fff2b8",demo:null,order:13},
  {id:"SG001",name:"Sangeet Night",cat:"Sangeet",desc:"Music-night page with performance line-up and dress code.",a:"#4a1d6b",b:"#e86aa8",demo:null,order:14},
  {id:"BR001",name:"Bridal Shower Blush",cat:"Bridal Shower",desc:"Blush and white with games and registry links.",a:"#e8a6b8",b:"#fff5f7",demo:null,order:15},
  {id:"BA001",name:"Bachelor Weekend",cat:"Bachelor Party",desc:"Itinerary, packing list and group RSVP for the trip.",a:"#17202e",b:"#4fd1a5",demo:null,order:16},
  {id:"FR001",name:"Festival Lights",cat:"Festival",desc:"Diwali and festive gatherings with golden lamps.",a:"#7c2d12",b:"#fbbf24",demo:null,order:17},
  {id:"CO001",name:"Launch Night",cat:"Corporate Event",desc:"Clean event page for launches and company meets.",a:"#0b1220",b:"#356dff",demo:null,order:18},
  {id:"BL001",name:"Grand Opening",cat:"Business Launch",desc:"Announce a shop or studio opening with directions.",a:"#1d3b2f",b:"#d9c27a",demo:null,order:19},
  {id:"FW001",name:"Fond Farewell",cat:"Farewell",desc:"A warm page for send-offs, with messages from friends.",a:"#3d4f6b",b:"#dfe6f0",demo:null,order:20},
  {id:"RT001",name:"Golden Retirement",cat:"Retirement",desc:"Celebrate a career with a timeline and event details.",a:"#6b4a1e",b:"#f1dfb0",demo:null,order:21},
  {id:"RU001",name:"Reunion Weekend",cat:"Reunion",desc:"School, college and family reunions with a guest list.",a:"#254e70",b:"#9fd3c7",demo:null,order:22},
  {id:"KB001",name:"Kids Carnival",cat:"Kids Party",desc:"Bright, playful page for children's parties.",a:"#ff7a59",b:"#ffd166",demo:null,order:23},
  {id:"MM001",name:"In Loving Memory",cat:"Memorial",desc:"A calm, respectful page for prayer meets and tributes.",a:"#2b2d33",b:"#c8c9ce",demo:null,order:24}
];
const CATS = ["All",...new Set(TEMPLATES.map(t => t.cat))];
function tplMessage(t){ return `Hi AEREMI DIGITAL! I'm interested in the ${t.name} Template (${t.id}). Please share customization options and pricing.`; }
function tplCard(t){
  const demo = t.demo
    ? `<a class="btn btn-ghost" href="${t.demo}">View live demo <span aria-hidden="true">↗</span></a>`
    : `<span class="demo-status" aria-label="Live demo not available yet">Preview coming soon</span>`;
  return `<article class="card design-card" data-reveal>
    <div class="art template-art" style="--a:${t.a};--b:${t.b}" role="img" aria-label="${t.name}, ${t.cat} design preview"><span class="art-label">A PERSONALIZED INVITATION</span><strong>${t.name}</strong><span class="art-rule" aria-hidden="true"></span><small>${t.cat}</small></div>
    <div class="tpl-body"><p class="design-category">${t.cat}<span>${t.id}</span></p><h3>${t.name}</h3><p class="design-desc">${t.desc}</p>
    <p class="price">${PRICE_PLACEHOLDER}</p>
    <div class="design-actions">${demo}<button class="btn btn-wa" data-wa="${tplMessage(t).replace(/"/g,"&quot;")}">Enquire <span aria-hidden="true">↗</span></button></div></div></article>`;
}
(function(){
  const grid = document.getElementById("tpl-grid"); if (!grid) return;
  const bar = document.getElementById("tpl-filters"), sort = document.getElementById("tpl-sort");
  const search = document.getElementById("tpl-search"), count = document.getElementById("tpl-count");
  const limit = +grid.dataset.limit || 99;
  let cat = new URLSearchParams(location.search).get("cat"); if (!CATS.includes(cat)) cat = "All";
  function draw(){
    let list = TEMPLATES.filter(t => cat === "All" || t.cat === cat);
    const query = search ? search.value.trim().toLowerCase() : "";
    if (query) list = list.filter(t => `${t.name} ${t.cat} ${t.desc}`.toLowerCase().includes(query));
    if (sort && sort.value === "newest") list = [...list].sort((x,y)=>y.order-x.order);
    const total = list.length;
    list = list.slice(0, limit);
    grid.innerHTML = list.length ? list.map(tplCard).join("") : `<p class="empty">No designs match those filters. Try another search or <button class="link" data-wa="Hi AEREMI DIGITAL! I'd like a custom ${cat} website.">ask us for a custom design</button>.</p>`;
    if (count) count.textContent = `Showing ${list.length}${total > limit ? ` of ${total}` : ""} ${total === 1 ? "design" : "designs"}`;
    bar.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.cat === cat));
    window.revealInit && window.revealInit();
  }
  const categories = bar.hasAttribute("data-featured") ? ["All", "Wedding", "Birthday", "Engagement", "Baby Shower"] : CATS;
  bar.innerHTML = categories.map(c => `<button class="chip" type="button" data-cat="${c}" aria-pressed="${c === cat}">${c}</button>`).join("");
  bar.addEventListener("click", e => { const button = e.target.closest("[data-cat]"); if (button) { cat = button.dataset.cat; draw(); } });
  search && search.addEventListener("input", draw);
  sort && sort.addEventListener("change", draw);
  draw();
})();
