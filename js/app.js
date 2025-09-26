
const $ = (s) => document.querySelector(s);
const grid = $("#grid");
const search = $("#search");
const category = $("#category");
const sort = $("#sort");
const btnTop = $("#btnTop");
const btnChannel = $("#btnChannel");
const btnQR = $("#btnQR");
const qrContainer = $("#qrContainer");

btnChannel.addEventListener("click", () => window.open(CHANNEL_URL, "_blank", "noopener"));
btnQR.addEventListener("click", () => {
  qrContainer.style.display = qrContainer.style.display === "none" ? "block" : "none";
  if (qrContainer.childElementCount === 0) {
    const q = new QRCode(4, 0);
    q.addData(CHANNEL_URL);
    const html = q.createImgTag(6);
    qrContainer.innerHTML = html;
  }
});

let PRODUCTS = [];
fetch("data/products.json")
  .then(r => r.json())
  .then(data => {
    PRODUCTS = data;
    render();
  })
  .catch(err => {
    console.error(err);
    grid.innerHTML = `<div class="card">No se pudo cargar el catálogo.</div>`;
  });

function starStr(x) {
  const full = Math.floor(x);
  const half = (x - full) >= .5 ? 1 : 0;
  return "★".repeat(full) + (half ? "½" : "") + "☆".repeat(5 - full - half);
}

function tag(label){return `<span class="tag">${label}</span>`}

function card(p){
  const prime = p.prime ? tag("Prime") : "";
  const cat = tag(p.category);
  const a = p.animal.split(" ")[0];
  const top = p.top ? `<span class="badge">TOP</span>` : "";
  return `<article class="card">
    ${top}
    <div class="avatar" aria-hidden="true">${a}</div>
    <div class="title-sm">${p.title}</div>
    <div class="stars" aria-label="Calificación ${p.rating}">${starStr(p.rating)} <span style="color:#95a3b8">(${p.rating})</span></div>
    <div class="price">$${p.price.toFixed(2)}</div>
    <div class="tags">${prime}${cat}</div>
    <div class="actions">
      <a class="btn accent" href="${p.affiliate_url}" target="_blank" rel="noopener">Ver en Amazon</a>
      <button class="btn" onclick='share(${JSON.stringify(p.id)})'>Compartir</button>
    </div>
  </article>`;
}

function share(id){
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  const msg = `${p.title} · ${p.affiliate_url}`;
  if (navigator.clipboard){ navigator.clipboard.writeText(msg); alert("Enlace copiado ✅"); }
  else { prompt("Copia el enlace:", msg); }
}

function applyFilters(list){
  const q = (search.value || "").toLowerCase().trim();
  const cat = category.value;
  let out = list.filter(p => (cat==="Todos" || p.category===cat) && p.title.toLowerCase().includes(q));
  switch (sort.value){
    case "price-asc": out.sort((a,b)=>a.price-b.price); break;
    case "price-desc": out.sort((a,b)=>b.price-a.price); break;
    case "rating-desc": out.sort((a,b)=>b.rating-a.rating); break;
    default: break;
  }
  return out;
}

function render(list = PRODUCTS){
  const items = applyFilters(list);
  grid.innerHTML = items.map(card).join("");
}

search.addEventListener("input", ()=>render());
category.addEventListener("change", ()=>render());
sort.addEventListener("change", ()=>render());
btnTop.addEventListener("click", ()=>{
  render(PRODUCTS.filter(p=>p.top).slice(0,10));
});

// GH Pages SPA-friendly routing not needed; this is purely static.
