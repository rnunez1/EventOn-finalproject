const GROUP_COLOR = {Food:"#e0533d", Vendor:"#1f7a7a", Service:"#6b3a6e", Stage:"#f7a928", Parking:"#4f9d4a"};
const GROUP_ICON  = {Food:"F", Vendor:"V", Service:"S", Stage:"★", Parking:"P"};
const GROUPS = ["Food","Vendor","Service","Stage","Parking"];

const places = [
  {id:"v1", name:"Smoky Pit BBQ", group:"Food", kind:"Food truck", products:"brisket, pulled pork, ribs, mac and cheese", booth:"FT-01", hours:"11:00 AM – 9:00 PM", phone:"(615) 555-0142", desc:"Slow-smoked meats and sides, cooked on site all day.", menu:["Brisket sandwich · $12","Pulled pork plate · $14","Mac & cheese · $5"], access:true, x:110, y:120},
  {id:"v2", name:"Taco Verde", group:"Food", kind:"Food truck", products:"tacos, horchata, vegetarian and vegan options", booth:"FT-02", hours:"10:30 AM – 8:30 PM", phone:"(615) 555-0177", desc:"Street-style tacos with a full vegetarian menu.", menu:["Al pastor taco · $4","Veggie taco · $4","Horchata · $3"], access:true, x:110, y:300},
  {id:"v3", name:"Sweet Crumbs Bakery", group:"Food", kind:"Food booth", products:"pastries, cakes, gluten-free cookies", booth:"B-12", hours:"9:00 AM – 6:00 PM", phone:"(615) 555-0163", desc:"Fresh pastries baked each morning, with gluten-free options.", menu:["Croissant · $4","GF chocolate chip cookie · $3","Slice of cake · $6"], access:false, x:300, y:120},
  {id:"v4", name:"Bloom & Brew", group:"Vendor", kind:"Booth", products:"coffee, tea, handmade candles", booth:"B-07", hours:"9:00 AM – 7:00 PM", phone:"(615) 555-0119", desc:"Local roasted coffee and hand-poured candles.", menu:["Cold brew · $5","Chai latte · $4.50"], access:true, x:300, y:300},
  {id:"v5", name:"Gem & Silver Co.", group:"Vendor", kind:"Booth", products:"jewelry, sterling silver, beads", booth:"B-03", hours:"10:00 AM – 8:00 PM", phone:"(615) 555-0188", desc:"Handcrafted silver jewelry and custom beadwork.", menu:[], access:true, x:470, y:120},
  {id:"v6", name:"Pedal Repair Lab", group:"Service", kind:"Bike repair", products:"bike repair, tune-ups, tire patches", booth:"SV-02", hours:"10:00 AM – 5:00 PM", phone:"(615) 555-0100", desc:"Quick tune-ups and flat repairs while you enjoy the fair.", menu:["Tune-up · $30","Flat repair · $12"], access:false, x:470, y:300},
  {id:"s1", name:"Main Stage", group:"Stage", kind:"Stage", products:"live music, talks, performances", booth:"STG-1", hours:"Schedule varies", phone:"", desc:"The main performance stage, with step-free seating along the east side.", menu:[], access:true, x:640, y:200},
  {id:"s2", name:"Accessible Restrooms", group:"Service", kind:"Restrooms", products:"accessible restrooms, baby changing", booth:"WC-1", hours:"Open all day", phone:"", desc:"Accessible restroom block beside the info booth.", menu:[], access:true, x:400, y:400},
  {id:"s3", name:"Info Booth", group:"Service", kind:"Information", products:"maps, lost and found, wristbands", booth:"INFO", hours:"9:00 AM – 9:00 PM", phone:"(615) 555-0100", desc:"Staff can answer questions and help you plan your route.", menu:[], access:true, x:400, y:230},
  {id:"s4", name:"First Aid", group:"Service", kind:"First aid", products:"first aid, quiet room", booth:"FA-1", hours:"Open all day", phone:"(615) 555-0911", desc:"Medical staff on site. Quiet room available for sensory breaks.", menu:[], access:true, x:680, y:380},
  {id:"p1", name:"North Lot Parking", group:"Parking", kind:"Parking", products:"parking, accessible spaces, drop-off", booth:"P-N", hours:"Open all day", phone:"", desc:"Accessible spaces are near the north gate.", menu:[], access:true, x:690, y:60}
];

const FAV_KEY = "eventon-favorites";
function loadFavs(){
  try { return JSON.parse(localStorage.getItem(FAV_KEY)) || []; } catch(e){ return []; }
}
function saveFavs(){
  try { localStorage.setItem(FAV_KEY, JSON.stringify([...state.favs])); } catch(e){}
}
const state = {group:"All", query:"", favOnly:false, selected:null, favs:new Set(loadFavs())};
const svgNS = "http://www.w3.org/2000/svg";
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

function matches(p){
  const q = state.query.trim().toLowerCase();
  const inQ = !q || [p.name,p.products,p.desc,p.kind,p.booth].join(" ").toLowerCase().includes(q);
  const inG = state.group === "All" || p.group === state.group;
  const inF = !state.favOnly || state.favs.has(p.id);
  return inQ && inG && inF;
}

function drawBase(){
  const svg = $("mapsvg");
  svg.innerHTML = `
    <rect x="0" y="0" width="800" height="460" rx="14" fill="#eef6e4"/>
    <rect x="60" y="60" width="290" height="300" rx="10" fill="#fbf1dc" stroke="#e5d3ad" stroke-dasharray="6 6"/>
    <path d="M60 230H700M250 60V360M420 60V460M560 60V460" stroke="#ffffff" stroke-width="16" fill="none"/>
    <path d="M60 230H700M250 60V360M420 60V460M560 60V460" stroke="#e8dcc2" stroke-width="2" fill="none" stroke-dasharray="2 8"/>
    <circle cx="640" cy="200" r="58" fill="#f9e3b5" opacity=".6"/>
    <text x="30" y="30" font-size="13" fill="#7a6a5a" font-weight="600">NORTH ↑</text>
    <g id="pins"></g>`;
}

function renderMap(){
  $("pins").innerHTML = places.map(p => {
    const dim = matches(p) ? "" : " dim";
    const sel = state.selected === p.id ? " sel" : "";
    return `<g class="pin${dim}${sel}" data-id="${p.id}" tabindex="0" role="button" aria-label="${esc(p.name)}">
      <circle class="dot" cx="${p.x}" cy="${p.y}" r="${state.selected===p.id?20:17}" fill="${GROUP_COLOR[p.group]}"/>
      <text class="ico" x="${p.x}" y="${p.y}">${GROUP_ICON[p.group]}</text>
      <text class="lbl" x="${p.x}" y="${p.y+34}" text-anchor="middle">${esc(p.name)}</text>
    </g>`;
  }).join("");
  document.querySelectorAll(".pin").forEach(g => {
    g.addEventListener("click", () => select(g.dataset.id));
    g.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " "){ e.preventDefault(); select(g.dataset.id); }
    });
  });
}

function renderChips(){
  const opts = ["All", ...GROUPS];
  $("chips").innerHTML = opts.map(o =>
    `<button class="chip${state.group===o?" on":""}" data-g="${o}">${o}</button>`).join("")
    + `<button class="chip${state.favOnly?" on":""}" data-fav="1">♥ Favorites (${state.favs.size})</button>`;
  $("chips").querySelectorAll("[data-g]").forEach(b => b.onclick = () => { state.group = b.dataset.g; $("cat").value = b.dataset.g; refresh(); });
  $("chips").querySelector("[data-fav]").onclick = () => { state.favOnly = !state.favOnly; refresh(); };
}

function renderList(){
  const items = places.filter(matches);
  $("list").innerHTML = items.length ? items.map(p => `
    <div class="item${state.selected===p.id?" sel":""}" data-id="${p.id}">
      <div><strong>${esc(p.name)}</strong><small>${esc(p.kind)} · Booth ${esc(p.booth)}</small></div>
      <button class="fav${state.favs.has(p.id)?" on":""}" data-fav="${p.id}" aria-label="Save ${esc(p.name)} to favorites" title="Save to favorites">♥</button>
    </div>`).join("") : `<div class="empty">No matches. Try another word or category.</div>`;
  $("list").querySelectorAll(".item").forEach(el => el.onclick = e => {
    if (e.target.closest(".fav")) return;
    select(el.dataset.id);
  });
  $("list").querySelectorAll(".fav").forEach(b => b.onclick = e => { e.stopPropagation(); toggleFav(b.dataset.fav); });
}

function renderDetail(){
  const p = places.find(x => x.id === state.selected);
  if (!p){
    $("detail").innerHTML = `<h3>Find a spot</h3><p class="meta">Tap a pin on the map or pick a result from the list to see its details, hours, menu, and position.</p>`;
    return;
  }
  $("detail").innerHTML = `
    <span class="tag tag-group g-${esc(p.group)}">${esc(p.group)}</span>
    ${p.access ? '<span class="tag acc">♿ Accessible</span>' : ''}
    <h3>${esc(p.name)}</h3>
    <div class="meta">${esc(p.kind)} · Booth ${esc(p.booth)}</div>
    <p>${esc(p.desc)}</p>
    <div class="meta"><strong>Hours:</strong> ${esc(p.hours)}${p.phone ? `<br><strong>Phone:</strong> ${esc(p.phone)}` : ""}</div>
    <div class="meta"><strong>Products:</strong> ${esc(p.products)}</div>
    ${p.menu.length ? `<strong>Menu</strong><ul>${p.menu.map(m => `<li>${esc(m)}</li>`).join("")}</ul>` : ""}
    <button class="btn ${state.favs.has(p.id) ? "" : "alt"}" data-fav="${p.id}">${state.favs.has(p.id) ? "♥ Saved to favorites" : "♡ Save to favorites"}</button>`;
  $("detail").querySelector("[data-fav]").onclick = () => toggleFav(p.id);
}

function select(id){
  state.selected = id;
  refresh();
  const el = document.querySelector(`#list .item[data-id="${id}"]`);
  if (el) el.scrollIntoView({block:"nearest", behavior:"smooth"});
}

function toggleFav(id){
  state.favs.has(id) ? state.favs.delete(id) : state.favs.add(id);
  saveFavs();
  refresh();
}

function refresh(){
  renderChips(); renderMap(); renderList(); renderDetail();
}

$("q").addEventListener("input", e => { state.query = e.target.value; refresh(); });
$("cat").addEventListener("change", e => { state.group = e.target.value; refresh(); });

// Schedule & announcements
const days = [
  {label:"Saturday", events:[
    {t:"9:30 AM", title:"Gates open & info booth opens", where:"Info Booth", placeId:"s3"},
    {t:"11:00 AM", title:"Pedal Repair Lab tune-up hour", where:"Service area SV-02", placeId:"v6"},
    {t:"1:00 PM", title:"Live music: Local Strings", where:"Main Stage", placeId:"s1"},
    {t:"4:00 PM", title:"Artisan jewelry demo", where:"Gem & Silver Co., B-03", placeId:"v5"},
    {t:"7:30 PM", title:"Headline set", where:"Main Stage", placeId:"s1"}
  ]},
  {label:"Sunday", events:[
    {t:"10:00 AM", title:"Farmers market hour", where:"Bakery row, B-12", placeId:"v3"},
    {t:"12:30 PM", title:"Food truck cook-off", where:"Food trucks, FT-01 & FT-02", placeId:"v1"},
    {t:"3:00 PM", title:"Community talk (moved from Stage 2)", where:"Main Stage", placeId:"s1"},
    {t:"6:00 PM", title:"Closing ceremony", where:"Main Stage", placeId:"s1"}
  ]}
];
const announcements = [
  "Update: the 3:00 PM community talk moved to the Main Stage.",
  "Parking: accessible spaces are near the north gate. Drop-off is open all day."
];
let activeDay = 0;

function renderSchedule(){
  $("days").innerHTML = days.map((d,i) =>
    `<button class="chip${i===activeDay?" on":""}" data-d="${i}">${d.label}</button>`).join("");
  $("days").querySelectorAll("[data-d]").forEach(b => b.onclick = () => { activeDay = +b.dataset.d; renderSchedule(); });
  $("schedCaption").textContent = `${days[activeDay].label} schedule — ${days[activeDay].events.length} events`;
  $("sched").innerHTML = days[activeDay].events.map(ev => `
    <tr>
      <th scope="row" class="time">${esc(ev.t)}</th>
      <td>${esc(ev.title)}</td>
      <td class="where">${esc(ev.where)}</td>
      <td><button class="chip" data-place="${esc(ev.placeId)}" title="Show ${esc(ev.where)} on the map">Map</button></td>
    </tr>`).join("");
  $("sched").querySelectorAll("[data-place]").forEach(b => b.onclick = () => {
    const hit = places.find(p => p.id === b.dataset.place);
    if (hit){
      state.selected = hit.id;
      state.group = "All";
      state.favOnly = false;
      state.query = "";
      $("cat").value = "All";
      $("q").value = "";
      refresh();
      $("map").scrollIntoView({behavior:"smooth", block:"center"});
    }
  });
}

function renderBanners(){
  $("banners").innerHTML = announcements.map((a,i) =>
    `<div class="banner"><span>📢 ${esc(a)}</span><button aria-label="Dismiss" data-i="${i}">×</button></div>`).join("");
  $("banners").querySelectorAll("button").forEach(b => b.onclick = () => { announcements.splice(+b.dataset.i,1); renderBanners(); });
}

drawBase();
refresh();
renderSchedule();
renderBanners();
