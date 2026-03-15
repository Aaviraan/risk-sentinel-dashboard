import { getRiskConfig, getEdgeCaseTag } from '../data.js';

/**
 * Render a 10-dot loyalty score indicator
 */
function renderLoyaltyDots(score) {
  let dots = '';
  for (let i = 1; i <= 10; i++) {
    if (i <= score) {
      const color = score <= 3 ? 'bg-red-400' : score <= 6 ? 'bg-amber-400' : 'bg-emerald-400';
      dots += `<span class="w-2 h-2 rounded-full ${color} inline-block"></span>`;
    } else {
      dots += `<span class="w-2 h-2 rounded-full bg-gray-700 inline-block"></span>`;
    }
  }
  return `<div class="flex items-center gap-0.5" title="Loyalty Score: ${score}/10">${dots}</div>`;
}

/**
 * Render the high-fidelity risk table with 10 orders
 */
export function renderRiskTable(container, orders, onViewTrace) {
  const tableRows = orders
    .map((order, idx) => {
      const risk = getRiskConfig(order.riskStatus);
      const edgeCase = getEdgeCaseTag(order.orderId);
      const absVariance = order.variance;
      const varianceColor =
        absVariance >= 10
          ? 'text-red-400'
          : absVariance >= 5
            ? 'text-amber-400'
            : 'text-emerald-400';

      const edgeBadge = edgeCase
        ? `<span class="ml-2 inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider
            ${edgeCase.color === 'cyan' ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/30' : ''}
            ${edgeCase.color === 'red' ? 'bg-red-500/15 text-red-400 border border-red-500/30' : ''}
            ${edgeCase.color === 'amber' ? 'bg-amber-500/15 text-amber-400 border border-amber-500/30' : ''}
          ">${edgeCase.icon} ${edgeCase.label}</span>`
        : '';

      return `
        <tr class="group border-b border-gray-800/50 hover:bg-gray-800/30 hover:shadow-sm transition-all duration-150 cursor-pointer animate-fade-in"
            style="animation-delay: ${idx * 40}ms"
            data-order-idx="${idx}">
          <td class="px-4 py-3.5">
            <div class="flex items-center gap-2.5">
              <div class="w-2 h-2 rounded-full ${risk.dot} shadow-sm" style="box-shadow: 0 0 6px ${risk.neon}40"></div>
              <div class="flex items-center flex-wrap gap-1">
                <span class="font-mono font-semibold text-white text-sm">${order.orderId}</span>
                ${edgeBadge}
              </div>
            </div>
          </td>
          <td class="px-4 py-3.5">
            <span class="text-sm text-gray-300 block truncate max-w-[160px]">${order.item}</span>
          </td>
          <td class="px-4 py-3.5 text-right">
            <span class="font-mono text-sm text-gray-400">${order.standardWeight.toFixed(2)} kg</span>
          </td>
          <td class="px-4 py-3.5 text-right">
            <span class="font-mono text-sm text-gray-300">${order.recordedWeight.toFixed(3)} kg</span>
          </td>
          <td class="px-4 py-3.5 text-right">
            <span class="font-mono text-sm font-bold ${varianceColor}">${order.varianceDisplay}</span>
          </td>
          <td class="px-4 py-3.5">
            <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border
              ${risk.bg} ${risk.text} ${risk.border} shadow-sm" style="box-shadow: 0 0 8px ${risk.neon}15">
              <span class="w-1.5 h-1.5 rounded-full ${risk.dot}" style="box-shadow: 0 0 4px ${risk.neon}"></span>
              ${risk.label}
            </span>
          </td>
          <td class="px-4 py-3.5">
            ${renderLoyaltyDots(order.loyaltyScore)}
          </td>
          <td class="px-4 py-3.5 text-right">
            <span class="font-mono text-sm font-semibold text-gray-300">$${order.unitCost.toFixed(2)}</span>
          </td>
          <td class="px-4 py-3.5 text-right">
            <button
              class="view-trace-btn inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-bold
                     bg-cyan-500/10 text-cyan-400 border border-cyan-500/25
                     hover:bg-cyan-500/20 hover:border-cyan-500/40 hover:shadow-lg hover:shadow-cyan-500/10
                     transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-cyan-500/40"
              data-order-idx="${idx}"
            >
              <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                <path stroke-linecap="round" stroke-linejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
              </svg>
              Audit Trace
            </button>
          </td>
        </tr>
      `;
    })
    .join('');

  container.innerHTML = `
    <div class="rounded-2xl bg-gray-900/80 border border-gray-700/40 overflow-hidden backdrop-blur-sm">
      <!-- Table Header Bar -->
      <div class="flex items-center justify-between px-5 py-4 border-b border-gray-800/80">
        <div class="flex items-center gap-3">
          <div class="flex items-center justify-center w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/20">
            <svg class="w-4 h-4 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
            </svg>
          </div>
          <div>
            <h2 class="text-sm font-bold text-white">Shipment Risk Analysis</h2>
            <p class="text-xs text-gray-500">${orders.length} orders audited by AI Sentinel</p>
          </div>
        </div>
        <div class="flex items-center gap-2">
          <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <span class="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            Live
          </span>
        </div>
      </div>

      <!-- Table -->
      <div class="overflow-x-auto custom-scrollbar">
        <table class="w-full" id="risk-table">
          <thead>
            <tr class="bg-gray-800/60">
              <th class="px-4 py-3 text-left text-[10px] font-bold uppercase tracking-widest text-gray-500">Order ID</th>
              <th class="px-4 py-3 text-left text-[10px] font-bold uppercase tracking-widest text-gray-500">Item</th>
              <th class="px-4 py-3 text-right text-[10px] font-bold uppercase tracking-widest text-gray-500">Std. Wt.</th>
              <th class="px-4 py-3 text-right text-[10px] font-bold uppercase tracking-widest text-gray-500">Rec. Wt.</th>
              <th class="px-4 py-3 text-right text-[10px] font-bold uppercase tracking-widest text-gray-500">Variance</th>
              <th class="px-4 py-3 text-left text-[10px] font-bold uppercase tracking-widest text-gray-500">Risk</th>
              <th class="px-4 py-3 text-left text-[10px] font-bold uppercase tracking-widest text-gray-500">Loyalty</th>
              <th class="px-4 py-3 text-right text-[10px] font-bold uppercase tracking-widest text-gray-500">Cost</th>
              <th class="px-4 py-3 text-right text-[10px] font-bold uppercase tracking-widest text-gray-500">Action</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-800/20">
            ${tableRows}
          </tbody>
        </table>
      </div>
    </div>
  `;

  // Attach click handlers
  container.querySelectorAll('.view-trace-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const idx = parseInt(btn.dataset.orderIdx);
      onViewTrace(orders[idx]);
    });
  });

  container.querySelectorAll('tr[data-order-idx]').forEach((row) => {
    row.addEventListener('click', () => {
      const idx = parseInt(row.dataset.orderIdx);
      onViewTrace(orders[idx]);
    });
  });
}
