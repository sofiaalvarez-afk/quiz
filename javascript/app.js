const API_URL = "https://api.jikan.moe/v4/top/anime?type=ona";
const state = { animes: [] };
const dom = {
  select: document.getElementById('animeSelect'),
  tableBody: document.querySelector('#animeTable tbody'),
  status: document.getElementById('status')
};
document.addEventListener('DOMContentLoaded', init);
async function init(){
  try{
    dom.status.textContent = "Cargando datos…";
    const res = await fetch(API_URL);
    if(!res.ok) throw new Error("HTTP " + res.status);
    const json = await res.json();
    state.animes = json.data || [];
    fillSelect(state.animes);
    renderTable(state.animes);
    dom.status.textContent = "Cargados " + state.animes.length + " títulos.";
  }catch(e){
    dom.status.textContent = "Error al cargar datos.";
    console.error(e);
  }
  dom.select.addEventListener('change', handleSelectChange);
}
function fillSelect(animes){
  dom.select.innerHTML = '<option value="all">— Mostrar todos —</option>';
  const frag = document.createDocumentFragment();
  animes.forEach(a=>{
    const op = document.createElement('option');
    op.value = a.title;
    op.textContent = a.title;
    frag.appendChild(op);
  });
  dom.select.appendChild(frag);
}
function renderTable(items){
  dom.tableBody.innerHTML = items.map(row=>{
    const titleEng = row.title_english || "—";
    const titleJp = row.title_japanese || "—";
    const episodes = row.episodes ?? "—";
    const duration = row.duration || "—";
    const img = row?.images?.jpg?.image_url || row?.images?.webp?.image_url || "";
    const esc = s=>String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");
    return `<tr>
      <td>${esc(titleEng)}</td>
      <td>${esc(titleJp)}</td>
      <td>${img?`<img src="${img}" alt="${esc(row.title||'Poster')}">`:"—"}</td>
      <td>${episodes}</td>
      <td>${esc(duration)}</td>
    </tr>`;
  }).join("");
}
function handleSelectChange(e){
  const v = e.target.value;
  if(v==="all"){ renderTable(state.animes); dom.status.textContent = "Mostrando " + state.animes.length + " títulos."; return;}
  const found = state.animes.filter(a=>a.title===v);
  renderTable(found);
  dom.status.textContent = `Mostrando 1 resultado para “${v}”.`;
}
