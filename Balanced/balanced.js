// Elementos Activos Corrientes
const addCA = document.getElementById('addCA');
const caName = document.getElementById('caName');
const caAmount = document.getElementById('caAmount');
const currentAssetsList = document.getElementById('currentAssetsList');

// Activos No Corrientes
const addNCA = document.getElementById('addNCA');
const ncaName = document.getElementById('ncaName');
const ncaAmount = document.getElementById('ncaAmount');
const nonCurrentAssetsList = document.getElementById('nonCurrentAssetsList');

// Pasivos Corrientes
const addCL = document.getElementById('addCL');
const clName = document.getElementById('clName');
const clAmount = document.getElementById('clAmount');
const currentLiabilitiesList = document.getElementById('currentLiabilitiesList');

// Pasivos No Corrientes
const addNCL = document.getElementById('addNCL');
const nclName = document.getElementById('nclName');
const nclAmount = document.getElementById('nclAmount');
const nonCurrentLiabilitiesList = document.getElementById('nonCurrentLiabilitiesList');

// Patrimonio
const addEQ = document.getElementById('addEQ');
const eqName = document.getElementById('eqName');
const eqAmount = document.getElementById('eqAmount');
const equityList = document.getElementById('equityList');

// Totales y resumen
const totalCurrentAssetsEl = document.getElementById('totalCurrentAssets');
const totalNonCurrentAssetsEl = document.getElementById('totalNonCurrentAssets');
const totalCurrentLiabilitiesEl = document.getElementById('totalCurrentLiabilities');
const totalNonCurrentLiabilitiesEl = document.getElementById('totalNonCurrentLiabilities');
const totalEquityEl = document.getElementById('totalEquity');

const r_totalAssets = document.getElementById('r_totalAssets');
const r_totalLiabilities = document.getElementById('r_totalLiabilities');
const r_totalEquity = document.getElementById('r_totalEquity');
const r_liabilitiesEquity = document.getElementById('r_liabilitiesEquity');
const statusBadge = document.getElementById('statusBadge');

const calculateBtn = document.getElementById('calculateBalance');
const resetBtn = document.getElementById('resetBalance');

const assetsDetailBody = document.querySelector('#assetsDetail tbody');
const liabilitiesDetailBody = document.querySelector('#liabilitiesDetail tbody');

// Estado
let currentAssets = [];
let nonCurrentAssets = [];
let currentLiabilities = [];
let nonCurrentLiabilities = [];
let equityItems = [];

// Utilidades
function num(v){ return Number(v) || 0; }
function fmt(v){
  const n = Number(v) || 0;
  return n.toLocaleString('es-CO', {style:'currency', currency:'COP', maximumFractionDigits:0});
}

// Renderizado de listas
function renderList(listEl, items, type){
  listEl.innerHTML = '';
  items.forEach((it, idx) => {
    const div = document.createElement('div');
    div.className = 'line';
    div.innerHTML = `<div class="desc">${it.name}</div><div style="display:flex;gap:0.6rem;align-items:center"><div class="amt">${fmt(it.amount)}</div><button data-idx="${idx}" data-type="${type}" class="remove">Eliminar</button></div>`;
    listEl.appendChild(div);
  });

  // attach remove handlers
  listEl.querySelectorAll('.remove').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.idx);
      const t = btn.dataset.type;
      removeItem(t, idx);
    });
  });
}

function removeItem(type, idx){
  switch(type){
    case 'ca': currentAssets.splice(idx,1); break;
    case 'nca': nonCurrentAssets.splice(idx,1); break;
    case 'cl': currentLiabilities.splice(idx,1); break;
    case 'ncl': nonCurrentLiabilities.splice(idx,1); break;
    case 'eq': equityItems.splice(idx,1); break;
  }
  saveState();
  renderAll();
}

// Agregar items
addCA.addEventListener('click', () => {
  const name = caName.value.trim();
  const amount = num(caAmount.value);
  if(!name || amount <= 0){ alert('Ingresa descripción y monto válido para Activo Corriente.'); return; }
  currentAssets.push({name, amount});
  caName.value=''; caAmount.value='';
  saveState(); renderAll();
});

addNCA.addEventListener('click', () => {
  const name = ncaName.value.trim();
  const amount = num(ncaAmount.value);
  if(!name || amount <= 0){ alert('Ingresa descripción y monto válido para Activo No Corriente.'); return; }
  nonCurrentAssets.push({name, amount});
  ncaName.value=''; ncaAmount.value='';
  saveState(); renderAll();
});

addCL.addEventListener('click', () => {
  const name = clName.value.trim();
  const amount = num(clAmount.value);
  if(!name || amount <= 0){ alert('Ingresa descripción y monto válido para Pasivo Corriente.'); return; }
  currentLiabilities.push({name, amount});
  clName.value=''; clAmount.value='';
  saveState(); renderAll();
});

addNCL.addEventListener('click', () => {
  const name = nclName.value.trim();
  const amount = num(nclAmount.value);
  if(!name || amount <= 0){ alert('Ingresa descripción y monto válido para Pasivo No Corriente.'); return; }
  nonCurrentLiabilities.push({name, amount});
  nclName.value=''; nclAmount.value='';
  saveState(); renderAll();
});

addEQ.addEventListener('click', () => {
  const name = eqName.value.trim();
  const amount = num(eqAmount.value);
  if(!name || amount <= 0){ alert('Ingresa descripción y monto válido para Patrimonio.'); return; }
  equityItems.push({name, amount});
  eqName.value=''; eqAmount.value='';
  saveState(); renderAll();
});

// Render detalle tablas
function renderDetailTables(){
  assetsDetailBody.innerHTML = '';
  liabilitiesDetailBody.innerHTML = '';

  // Activos: CA + NCA
  currentAssets.forEach(it => {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${it.name}</td><td>${fmt(it.amount)}</td><td></td>`;
    assetsDetailBody.appendChild(tr);
  });
  nonCurrentAssets.forEach(it => {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${it.name}</td><td>${fmt(it.amount)}</td><td></td>`;
    assetsDetailBody.appendChild(tr);
  });

  // Pasivos y Patrimonio
  currentLiabilities.forEach(it => {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${it.name}</td><td>${fmt(it.amount)}</td><td></td>`;
    liabilitiesDetailBody.appendChild(tr);
  });
  nonCurrentLiabilities.forEach(it => {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${it.name}</td><td>${fmt(it.amount)}</td><td></td>`;
    liabilitiesDetailBody.appendChild(tr);
  });
  equityItems.forEach(it => {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${it.name}</td><td>${fmt(it.amount)}</td><td></td>`;
    liabilitiesDetailBody.appendChild(tr);
  });
}

// Cálculo y render
function calculateAndRender(){
  const totalCA = currentAssets.reduce((s,i)=>s + num(i.amount), 0);
  const totalNCA = nonCurrentAssets.reduce((s,i)=>s + num(i.amount), 0);
  const totalCL = currentLiabilities.reduce((s,i)=>s + num(i.amount), 0);
  const totalNCL = nonCurrentLiabilities.reduce((s,i)=>s + num(i.amount), 0);
  const totalEQ = equityItems.reduce((s,i)=>s + num(i.amount), 0);

  const totalAssets = totalCA + totalNCA;
  const totalLiabilities = totalCL + totalNCL;
  const liabilitiesPlusEquity = totalLiabilities + totalEQ;

  // Mostrar totales
  totalCurrentAssetsEl.textContent = fmt(totalCA);
  totalNonCurrentAssetsEl.textContent = fmt(totalNCA);
  totalCurrentLiabilitiesEl.textContent = fmt(totalCL);
  totalNonCurrentLiabilitiesEl.textContent = fmt(totalNCL);
  totalEquityEl.textContent = fmt(totalEQ);

  r_totalAssets.textContent = fmt(totalAssets);
  r_totalLiabilities.textContent = fmt(totalLiabilities);
  r_totalEquity.textContent = fmt(totalEQ);
  r_liabilitiesEquity.textContent = fmt(liabilitiesPlusEquity);

  // Estado del balance
  if(Math.abs(totalAssets - liabilitiesPlusEquity) < 0.5){ // tolerancia por centavos
    statusBadge.textContent = 'Cuadra';
    statusBadge.className = 'badge success';
  } else {
    statusBadge.textContent = 'No cuadra';
    statusBadge.className = 'badge danger';
  }

  renderDetailTables();
}

// Renderiza todas las listas
function renderAll(){
  renderList(currentAssetsList, currentAssets, 'ca');
  renderList(nonCurrentAssetsList, nonCurrentAssets, 'nca');
  renderList(currentLiabilitiesList, currentLiabilities, 'cl');
  renderList(nonCurrentLiabilitiesList, nonCurrentLiabilities, 'ncl');
  renderList(equityList, equityItems, 'eq');
  calculateAndRender();
}

// Guardado en localStorage
function saveState(){
  const state = {
    currentAssets, nonCurrentAssets, currentLiabilities, nonCurrentLiabilities, equityItems
  };
  localStorage.setItem('balanceState', JSON.stringify(state));
}

function loadState(){
  const raw = localStorage.getItem('balanceState');
  if(!raw) return;
  try{
    const s = JSON.parse(raw);
    currentAssets = s.currentAssets || [];
    nonCurrentAssets = s.nonCurrentAssets || [];
    currentLiabilities = s.currentLiabilities || [];
    nonCurrentLiabilities = s.nonCurrentLiabilities || [];
    equityItems = s.equityItems || [];
  }catch(e){ console.warn('No se pudo cargar estado del balance', e) }
}

// Reset
resetBtn.addEventListener('click', () => {
  if(!confirm('¿Limpiar todos los datos del balance?')) return;
  currentAssets = []; nonCurrentAssets = []; currentLiabilities = []; nonCurrentLiabilities = []; equityItems = [];
  saveState();
  renderAll();
  localStorage.removeItem('balanceState');
});

// Calcular botón
calculateBtn.addEventListener('click', () => {
  calculateAndRender();
  saveState();
});

// Inicialización
loadState();
renderAll();
