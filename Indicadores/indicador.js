// Elementos de entrada
const assetCurrent = document.getElementById('assetCurrent');
const inventories = document.getElementById('inventories');
const liabCurrent = document.getElementById('liabCurrent');
const totalAssets = document.getElementById('totalAssets');
const totalLiabilities = document.getElementById('totalLiabilities');
const totalEquity = document.getElementById('totalEquity');
const financialOblig = document.getElementById('financialOblig');

const revenue = document.getElementById('revenue');
const operatingProfit = document.getElementById('operatingProfit');
const financialExpense = document.getElementById('financialExpense');
const ebt = document.getElementById('ebt');
const dandA = document.getElementById('dandA');
const netProfit = document.getElementById('netProfit');
const cogs = document.getElementById('cogs');

// Botones
const calcBtn = document.getElementById('calcIndicators');
const resetBtn = document.getElementById('resetIndicators');
const saveBtn = document.getElementById('saveIndicators');

// Resultados
const r_workingCapital = document.getElementById('r_workingCapital');
const r_currentRatio = document.getElementById('r_currentRatio');
const r_quickRatio = document.getElementById('r_quickRatio');

const r_debtToAssets = document.getElementById('r_debtToAssets');
const r_shortConcentration = document.getElementById('r_shortConcentration');
const r_finDebt = document.getElementById('r_finDebt');
const r_leverage = document.getElementById('r_leverage');
const r_shortDebtToAssets = document.getElementById('r_shortDebtToAssets');
const r_interestCoverage = document.getElementById('r_interestCoverage');

const r_ebita = document.getElementById('r_ebita');
const r_netMargin = document.getElementById('r_netMargin');
const r_roa = document.getElementById('r_roa');
const r_roe = document.getElementById('r_roe');
const r_inventoryTurnover = document.getElementById('r_inventoryTurnover');
const r_daysInventory = document.getElementById('r_daysInventory');

// Utilidades
function num(v){ return Number(v) || 0; }
function pct(v){ return (isFinite(v) ? (v) : 0); }
function fmtCurrency(v){ return v.toLocaleString('es-CO', {style:'currency', currency:'COP', maximumFractionDigits:0}); }
function fmtNumber(v, digits=2){ return Number(v).toFixed(digits); }

// Cálculos
function calculateIndicators(){
  const AC = num(assetCurrent.value);
  const INV = num(inventories.value);
  const PC = num(liabCurrent.value);
  const TA = num(totalAssets.value);
  const TP = num(totalLiabilities.value);
  const TE = num(totalEquity.value);
  const OF = num(financialOblig.value);

  const REV = num(revenue.value);
  const OP = num(operatingProfit.value);
  const FINEXP = num(financialExpense.value);
  const EBT = num(ebt.value);
  const DA = num(dandA.value);
  const NET = num(netProfit.value);
  const COGS = num(cogs.value);

  // Liquidez
  const workingCapital = AC - PC;
  const currentRatio = PC === 0 ? null : AC / PC;
  const quickRatio = PC === 0 ? null : (AC - INV) / PC;

  // Endeudamiento
  const debtToAssets = TA === 0 ? null : TP / TA;
  const shortConcentration = TP === 0 ? null : PC / TP;
  const finDebt = TP === 0 ? null : OF / TP;
  const leverage = TE === 0 ? null : TA / TE;
  const shortDebtToAssets = TA === 0 ? null : PC / TA;
  const interestCoverage = FINEXP === 0 ? null : OP / FINEXP;

  // Rentabilidad
  const ebita = EBT + DA;
  const netMargin = REV === 0 ? null : NET / REV;
  const roa = TA === 0 ? null : NET / TA;
  const roe = TE === 0 ? null : NET / TE;

  // Inventarios
  const inventoryTurnover = INV === 0 ? null : COGS / INV;
  const daysInventory = inventoryTurnover === 0 || inventoryTurnover === null ? null : 365 / inventoryTurnover;

  // Mostrar resultados
  r_workingCapital.textContent = fmtCurrency(workingCapital);
  r_currentRatio.textContent = currentRatio === null ? '—' : fmtNumber(currentRatio,2);
  r_quickRatio.textContent = quickRatio === null ? '—' : fmtNumber(quickRatio,2);

  r_debtToAssets.textContent = debtToAssets === null ? '—' : fmtNumber(debtToAssets,2);
  r_shortConcentration.textContent = shortConcentration === null ? '—' : fmtNumber(shortConcentration,2);
  r_finDebt.textContent = finDebt === null ? '—' : fmtNumber(finDebt,2);
  r_leverage.textContent = leverage === null ? '—' : fmtNumber(leverage,2);
  r_shortDebtToAssets.textContent = shortDebtToAssets === null ? '—' : fmtNumber(shortDebtToAssets,2);
  r_interestCoverage.textContent = interestCoverage === null ? '—' : fmtNumber(interestCoverage,2);

  r_ebita.textContent = fmtCurrency(ebita);
  r_netMargin.textContent = netMargin === null ? '—' : fmtNumber(netMargin,2);
  r_roa.textContent = roa === null ? '—' : fmtNumber(roa,2);
  r_roe.textContent = roe === null ? '—' : fmtNumber(roe,2);

  r_inventoryTurnover.textContent = inventoryTurnover === null ? '—' : fmtNumber(inventoryTurnover,2);
  r_daysInventory.textContent = daysInventory === null ? '—' : fmtNumber(daysInventory,1);

  // Guardar estado
  saveState();
}

// Guardado en localStorage
function saveState(){
  const state = {
    assetCurrent: num(assetCurrent.value),
    inventories: num(inventories.value),
    liabCurrent: num(liabCurrent.value),
    totalAssets: num(totalAssets.value),
    totalLiabilities: num(totalLiabilities.value),
    totalEquity: num(totalEquity.value),
    financialOblig: num(financialOblig.value),
    revenue: num(revenue.value),
    operatingProfit: num(operatingProfit.value),
    financialExpense: num(financialExpense.value),
    ebt: num(ebt.value),
    dandA: num(dandA.value),
    netProfit: num(netProfit.value),
    cogs: num(cogs.value)
  };
  localStorage.setItem('indicatorsState', JSON.stringify(state));
}

function loadState(){
  const raw = localStorage.getItem('indicatorsState');
  if(!raw) return;
  try{
    const s = JSON.parse(raw);
    assetCurrent.value = s.assetCurrent || 0;
    inventories.value = s.inventories || 0;
    liabCurrent.value = s.liabCurrent || 0;
    totalAssets.value = s.totalAssets || 0;
    totalLiabilities.value = s.totalLiabilities || 0;
    totalEquity.value = s.totalEquity || 0;
    financialOblig.value = s.financialOblig || 0;
    revenue.value = s.revenue || 0;
    operatingProfit.value = s.operatingProfit || 0;
    financialExpense.value = s.financialExpense || 0;
    ebt.value = s.ebt || 0;
    dandA.value = s.dandA || 0;
    netProfit.value = s.netProfit || 0;
    cogs.value = s.cogs || 0;
  }catch(e){ console.warn('No se pudo cargar estado', e) }
}

// Reset
resetBtn.addEventListener('click', () => {
  if(!confirm('¿Limpiar todos los datos de indicadores?')) return;
  document.querySelectorAll('input[type="number"]').forEach(i => i.value = 0);
  calculateIndicators();
  localStorage.removeItem('indicatorsState');
});

// Eventos
calcBtn.addEventListener('click', calculateIndicators);
saveBtn.addEventListener('click', saveState);

// Calcular en cambios para feedback inmediato
document.querySelectorAll('input[type="number"]').forEach(i => {
  i.addEventListener('input', () => {
    // recalcula en tiempo real
    calculateIndicators();
  });
});

// Inicialización
loadState();
calculateIndicators();
