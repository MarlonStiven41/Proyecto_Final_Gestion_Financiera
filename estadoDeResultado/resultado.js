document.addEventListener('DOMContentLoaded', () => {

  // Elementos
  const revenueEl = document.getElementById('revenue');
  const cogsEl = document.getElementById('cogs');
  const finIncomeEl = document.getElementById('finIncome');
  const finExpenseEl = document.getElementById('finExpense');
  const gainOnSaleEl = document.getElementById('gainOnSale');
  const taxRateEl = document.getElementById('taxRate');

  const addOpexBtn = document.getElementById('addOpex');
  const opexNameEl = document.getElementById('opexName');
  const opexAmountEl = document.getElementById('opexAmount');
  const opexListEl = document.getElementById('opexList');
  const opexTableBody = document.querySelector('#opexTable tbody');

  const calculateBtn = document.getElementById('calculate');
  const resetBtn = document.getElementById('reset');

  // Result elements
  const r_revenue = document.getElementById('r_revenue');
  const r_cogs = document.getElementById('r_cogs');
  const r_grossProfit = document.getElementById('r_grossProfit');
  const r_opex = document.getElementById('r_opex');
  const r_operatingProfit = document.getElementById('r_operatingProfit');
  const r_finNet = document.getElementById('r_finNet');
  const r_ebt = document.getElementById('r_ebt');
  const r_taxes = document.getElementById('r_taxes');
  const r_netProfit = document.getElementById('r_netProfit');

  let opexItems = [];

  // Utilidades
  function fmt(v){
    const n = Number(v) || 0;
    return n.toLocaleString('es-CO', {style:'currency', currency:'COP', maximumFractionDigits:0});
  }
  function num(v){ return Number(v) || 0; }

  // Manejo de gastos operativos
  function renderOpex(){
    opexListEl.innerHTML = '';
    opexTableBody.innerHTML = '';

    opexItems.forEach((it, idx) => {
      // lista compacta
      const div = document.createElement('div');
      div.className = 'row';
      div.innerHTML = `<div style="flex:1"><strong>${it.name}</strong></div>
                       <div style="min-width:120px;text-align:right">${fmt(it.amount)}</div>
                       <div><button data-idx="${idx}" class="remove">Eliminar</button></div>`;
      opexListEl.appendChild(div);

      // tabla detalle
      const tr = document.createElement('tr');
      tr.innerHTML = `<td>${it.name}</td><td>${fmt(it.amount)}</td>
                      <td><button data-idx="${idx}" class="remove small">Eliminar</button></td>`;
      opexTableBody.appendChild(tr);
    });

    // attach remove handlers (correcto)
    document.querySelectorAll('.remove').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const i = Number(btn.dataset.idx);
        if (!Number.isNaN(i)) {
          opexItems.splice(i, 1);
          saveState();
          renderOpex();
          calculateAll();
        }
      });
    });
  }

  addOpexBtn.addEventListener('click', () => {
    const name = opexNameEl.value.trim();
    const amount = num(opexAmountEl.value);
    if(!name || amount <= 0){
      alert('Ingresa nombre y monto válido para el gasto operativo.');
      return;
    }
    opexItems.push({name, amount});
    opexNameEl.value = '';
    opexAmountEl.value = '';
    renderOpex();
    saveState();
    calculateAll();
  });

  // Cálculo principal
  function calculateAll(){
    const revenue = num(revenueEl.value);
    const cogs = num(cogsEl.value);
    const finIncome = num(finIncomeEl.value);
    const finExpense = num(finExpenseEl.value);
    const gainOnSale = num(gainOnSaleEl.value);
    const taxRate = num(taxRateEl.value) / 100;

    const totalOpex = opexItems.reduce((s,i)=>s + num(i.amount), 0);

    const grossProfit = revenue - cogs;
    const operatingProfit = grossProfit - totalOpex;
    const finNet = finIncome - finExpense + gainOnSale;
    const ebt = operatingProfit + finNet;
    const taxes = Math.max(0, ebt * taxRate);
    const netProfit = ebt - taxes;

    // Mostrar resultados
    r_revenue.textContent = fmt(revenue);
    r_cogs.textContent = fmt(cogs);
    r_grossProfit.textContent = fmt(grossProfit);
    r_opex.textContent = fmt(totalOpex);
    r_operatingProfit.textContent = fmt(operatingProfit);
    r_finNet.textContent = fmt(finNet);
    r_ebt.textContent = fmt(ebt);
    r_taxes.textContent = fmt(taxes);
    r_netProfit.textContent = fmt(netProfit);

    // Guardar
    saveState();
  }

  // Guardado local temporal
  function saveState(){
    const state = {
      revenue: num(revenueEl.value),
      cogs: num(cogsEl.value),
      finIncome: num(finIncomeEl.value),
      finExpense: num(finExpenseEl.value),
      gainOnSale: num(gainOnSaleEl.value),
      taxRate: num(taxRateEl.value),
      opexItems
    };
    localStorage.setItem('incomeState', JSON.stringify(state));
  }

  function loadState(){
    const raw = localStorage.getItem('incomeState');
    if(!raw) return;
    try{
      const s = JSON.parse(raw);
      revenueEl.value = s.revenue || 0;
      cogsEl.value = s.cogs || 0;
      finIncomeEl.value = s.finIncome || 0;
      finExpenseEl.value = s.finExpense || 0;
      gainOnSaleEl.value = s.gainOnSale || 0;
      taxRateEl.value = s.taxRate || 0;
      opexItems = s.opexItems || [];
      renderOpex();
      calculateAll();
    }catch(e){ console.warn('No se pudo cargar estado', e) }
  }

  // Reset
  resetBtn.addEventListener('click', () => {
    if(!confirm('¿Limpiar todos los datos?')) return;
    revenueEl.value = 0;
    cogsEl.value = 0;
    finIncomeEl.value = 0;
    finExpenseEl.value = 0;
    gainOnSaleEl.value = 0;
    taxRateEl.value = 0;
    opexItems = [];
    renderOpex();
    calculateAll();
    localStorage.removeItem('incomeState');
  });

  // Eventos
  calculateBtn.addEventListener('click', calculateAll);

  // Calcular al cambiar valores numéricos para feedback inmediato
  [revenueEl, cogsEl, finIncomeEl, finExpenseEl, gainOnSaleEl, taxRateEl].forEach(el => {
    el.addEventListener('input', () => {
      calculateAll();
    });
  });

  // Navegación simple (fuera de renderOpex)
  document.querySelectorAll('.nav-link').forEach(a => {
    a.addEventListener('click', (e) => {
      const target = a.dataset.target || a.getAttribute('href').replace('#','');
      if (a.dataset.target) {
        e.preventDefault();
        document.querySelectorAll('.nav-link').forEach(x => x.classList.remove('active'));
        a.classList.add('active');
        document.querySelectorAll('.panel').forEach(p => p.style.display = p.id === target ? 'block' : 'none');
        history.replaceState(null, '', `#${target}`);
      } // si no tiene data-target, dejamos que el navegador navegue normalmente
    });
  });

  // Inicialización
  loadState();
  renderOpex();
  calculateAll();

}); // end DOMContentLoaded

