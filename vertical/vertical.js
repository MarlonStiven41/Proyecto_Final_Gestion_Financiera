// Income statement elements
const incomeBaseEl = document.getElementById('incomeBase');
const incomeListEl = document.getElementById('incomeList');
const incNameEl = document.getElementById('incName');
const incAmountEl = document.getElementById('incAmount');
const addIncBtn = document.getElementById('addInc');
const incomeTableBody = document.querySelector('#incomeTable tbody');
const incomeBaseDisplay = document.getElementById('incomeBaseDisplay');
const incomeBasePct = document.getElementById('incomeBasePct');

// Balance elements
const balanceBaseEl = document.getElementById('balanceBase');
const assetListEl = document.getElementById('assetList');
const assetNameEl = document.getElementById('assetName');
const assetAmountEl = document.getElementById('assetAmount');
const addAssetBtn = document.getElementById('addAsset');
const balanceTableBody = document.querySelector('#balanceTable tbody');
const balanceBaseDisplay = document.getElementById('balanceBaseDisplay');
const balanceBasePct = document.getElementById('balanceBasePct');

// Actions
const calcBtn = document.getElementById('calcVertical');
const resetBtn = document.getElementById('resetVertical');
const saveBtn = document.getElementById('saveVertical');

// State
let incomeItems = [];
let assetItems = [];

// Utilities
function num(v){ return Number(v) || 0; }
function fmtCurrency(v){ return v.toLocaleString('es-CO', {style:'currency', currency:'COP', maximumFractionDigits:0}); }
function fmtPct(v){ return (isFinite(v) ? (v*100).toFixed(2) + '%' : '—'); }

// Render helpers
function renderIncomeList(){
  incomeListEl.innerHTML = '';
  incomeItems.forEach((it, idx) => {
    const div = document.createElement('div');
    div.className = 'line';
    div.innerHTML = `<div class="desc">${it.name}</div><div style="display:flex;gap:0.6rem;align-items:center"><div class="amt">${fmtCurrency(it.amount)}</div><button data-idx="${idx}" class="removeInc">Eliminar</button></div>`;
    incomeListEl.appendChild(div);
  });
  attachIncomeRemovers();
}

function renderAssetList(){
  assetListEl.innerHTML = '';
  assetItems.forEach((it, idx) => {
    const div = document.createElement('div');
    div.className = 'line';
    div.innerHTML = `<div class="desc">${it.name}</div><div style="display:flex;gap:0.6rem;align-items:center"><div class="amt">${fmtCurrency(it.amount)}</div><button data-idx="${idx}" class="removeAsset">Eliminar</button></div>`;
    assetListEl.appendChild(div);
  });
  attachAssetRemovers();
}

function attachIncomeRemovers(){
  document.querySelectorAll('.removeInc').forEach(btn => {
    btn.addEventListener('click', () => {
      const i = Number(btn.dataset.idx);
      incomeItems.splice(i,1);
      saveState();
      renderAll();
    });
  });
}

function attachAssetRemovers(){
  document.querySelectorAll('.removeAsset').forEach(btn => {
    btn.addEventListener('click', () => {
      const i = Number(btn.dataset.idx);
      assetItems.splice(i,1);
      saveState();
      renderAll();
    });
  });
}

// Add handlers
addIncBtn.addEventListener('click', () => {
  const name = incNameEl.value.trim();
  const amount = num(incAmountEl.value);
  if(!name || amount === 0){ alert('Ingresa descripción y monto válido para la partida del Estado de Resultados.'); return; }
  incomeItems.push({name, amount});
  incNameEl.value=''; incAmountEl.value='';
  saveState(); renderAll();
});

addAssetBtn.addEventListener('click', () => {
  const name = assetNameEl.value.trim();
  const amount = num(assetAmountEl.value);
  if(!name || amount === 0){ alert('Ingresa descripción y monto válido para la partida del Balance.'); return; }
  assetItems.push({name, amount});
  assetNameEl.value=''; assetAmountEl.value='';
  saveState(); renderAll();
});

// Calculation and render tables
function calculateVertical(){
  const incomeBase = num(incomeBaseEl.value);
  const balanceBase = num(balanceBaseEl.value);

  // Income table
  incomeTableBody.innerHTML = '';
  incomeItems.forEach(it => {
    const pct = incomeBase === 0 ? null : it.amount / incomeBase;
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${it.name}</td><td>${fmtCurrency(it.amount)}</td><td>${pct === null ? '—' : (pct*100).toFixed(2 + 0) + '%'}</td><td></td>`;
    incomeTableBody.appendChild(tr);
  });
  incomeBaseDisplay.textContent = fmtCurrency(incomeBase);
  incomeBasePct.textContent = '100.00%';

  // Balance table
  balanceTableBody.innerHTML = '';
  assetItems.forEach(it => {
    const pct = balanceBase === 0 ? null : it.amount / balanceBase;
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${it.name}</td><td>${fmtCurrency(it.amount)}</td><td>${pct === null ? '—' : (pct*100).toFixed(2) + '%'}</td><td></td>`;
    balanceTableBody.appendChild(tr);
  });
  balanceBaseDisplay.textContent = fmtCurrency(balanceBase);
  balanceBasePct.textContent = '100.00%';

  saveState();
}

// Render all lists and tables
function renderAll(){
  renderIncomeList();
  renderAssetList();
  calculateVertical();
}

// Persistence
function saveState(){
  const state = {
    incomeBase: num(incomeBaseEl.value),
    balanceBase: num(balanceBaseEl.value),
    incomeItems,
    assetItems
  };
  localStorage.setItem('verticalState', JSON.stringify(state));
}

function loadState(){
  const raw = localStorage.getItem('verticalState');
  if(!raw) return;
  try{
    const s = JSON.parse(raw);
    incomeBaseEl.value = s.incomeBase || 0;
    balanceBaseEl.value = s.balanceBase || 0;
    incomeItems = s.incomeItems || [];
    assetItems = s.assetItems || [];
  }catch(e){ console.warn('No se pudo cargar estado vertical', e) }
}

// Reset
resetBtn.addEventListener('click', () => {
  if(!confirm('¿Limpiar todos los datos del análisis vertical?')) return;
  incomeBaseEl.value = 0;
  balanceBaseEl.value = 0;
  incomeItems = [];
  assetItems = [];
  saveState();
  renderAll();
  localStorage.removeItem('verticalState');
});

// Buttons
calcBtn.addEventListener('click', calculateVertical);
saveBtn.addEventListener('click', saveState);

// Recalculate on input change for immediate feedback
document.querySelectorAll('input[type="number"]').forEach(i => {
  i.addEventListener('input', () => {
    calculateVertical();
  });
});

// Init
loadState();
renderAll();
