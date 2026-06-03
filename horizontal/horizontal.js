// Elementos
const hName = document.getElementById('hName');
const hBase = document.getElementById('hBase');
const hCompare = document.getElementById('hCompare');
const addH = document.getElementById('addH');

const calcH = document.getElementById('calcH');
const resetH = document.getElementById('resetH');
const saveH = document.getElementById('saveH');

const horizontalTableBody = document.querySelector('#horizontalTable tbody');
const totalBaseEl = document.getElementById('totalBase');
const totalCompareEl = document.getElementById('totalCompare');
const totalAbsEl = document.getElementById('totalAbs');
const totalPctEl = document.getElementById('totalPct');

let items = [];

// Utilidades
function num(v){ return Number(v) || 0; }
function fmtCurrency(v){ return v.toLocaleString('es-CO', {style:'currency', currency:'COP', maximumFractionDigits:0}); }
function fmtPct(v){ return (isFinite(v) ? (v*100).toFixed(2) + '%' : '—'); }

// Render tabla
function renderTable(){
  horizontalTableBody.innerHTML = '';
  let totalBase = 0, totalCompare = 0, totalAbs = 0;

  items.forEach((it, idx) => {
    const base = num(it.base);
    const comp = num(it.compare);
    const abs = comp - base;
    const pct = base === 0 ? (comp === 0 ? 0 : null) : (abs / base);

    totalBase += base;
    totalCompare += comp;
    totalAbs += abs;

    const tr = document.createElement('tr');
    const pctText = pct === null ? '—' : fmtPct(pct);
    const pctClass = pct === null ? 'pct-neutral' : (pct > 0 ? 'pct-up' : (pct < 0 ? 'pct-down' : 'pct-neutral'));

    tr.innerHTML = `
      <td>${escapeHtml(it.name)}</td>
      <td>${fmtCurrency(base)}</td>
      <td>${fmtCurrency(comp)}</td>
      <td>${fmtCurrency(abs)}</td>
      <td class="${pctClass}">${pctText}</td>
      <td><button data-idx="${idx}" class="btn small remove">Eliminar</button></td>
    `;
    horizontalTableBody.appendChild(tr);
  });

  // Totales y porcentaje total (variación total sobre base total)
  const totalPct = totalBase === 0 ? (totalCompare === 0 ? null : null) : (totalAbs / totalBase);

  totalBaseEl.textContent = fmtCurrency(totalBase);
  totalCompareEl.textContent = fmtCurrency(totalCompare);
  totalAbsEl.textContent = fmtCurrency(totalAbs);
  totalPctEl.textContent = totalPct === null ? '—' : (totalPct*100).toFixed(2) + '%';

  // attach remove handlers
  document.querySelectorAll('.remove').forEach(btn => {
    btn.addEventListener('click', () => {
      const i = Number(btn.dataset.idx);
      items.splice(i,1);
      saveState();
      renderTable();
    });
  });

  saveState();
}

// Escape HTML to avoid injection
function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// Add item
addH.addEventListener('click', () => {
  const name = hName.value.trim();
  const base = num(hBase.value);
  const compare = num(hCompare.value);
  if(!name){ alert('Ingresa una descripción para la partida.'); return; }
  // allow zero values but warn if both zero
  if(base === 0 && compare === 0){
    if(!confirm('Ambos valores son cero. ¿Deseas agregar la partida de todos modos?')) return;
  }
  items.push({name, base, compare});
  hName.value=''; hBase.value=''; hCompare.value='';
  renderTable();
});

// Calcular (re-render)
calcH.addEventListener('click', () => {
  renderTable();
});

// Reset
resetH.addEventListener('click', () => {
  if(!confirm('¿Limpiar todas las partidas del análisis horizontal?')) return;
  items = [];
  saveState();
  renderTable();
  localStorage.removeItem('horizontalState');
});

// Guardar
saveH.addEventListener('click', () => {
  saveState();
  alert('Datos guardados localmente.');
});

// Persistencia
function saveState(){
  const state = { items };
  localStorage.setItem('horizontalState', JSON.stringify(state));
}

function loadState(){
  const raw = localStorage.getItem('horizontalState');
  if(!raw) return;
  try{
    const s = JSON.parse(raw);
    items = s.items || [];
  }catch(e){ console.warn('No se pudo cargar estado horizontal', e) }
}

// Recalcular al cambiar inputs para feedback inmediato
[hName, hBase, hCompare].forEach(i => {
  i.addEventListener('keydown', (e) => {
    if(e.key === 'Enter'){ e.preventDefault(); addH.click(); }
  });
});

// Inicialización
loadState();
renderTable();
