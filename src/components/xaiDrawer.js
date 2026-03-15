import { getRiskConfig, getEdgeCaseTag } from '../data.js';

let drawerEl = null;
let backdropEl = null;
let isOpen = false;

/**
 * Initialize the XAI drawer (call once on app init)
 */
export function initDrawer() {
  backdropEl = document.createElement('div');
  backdropEl.id = 'xai-backdrop';
  backdropEl.className =
    'fixed inset-0 bg-black/60 backdrop-blur-sm z-40 hidden opacity-0 transition-opacity duration-200';
  backdropEl.addEventListener('click', closeDrawer);

  drawerEl = document.createElement('div');
  drawerEl.id = 'xai-drawer';
  drawerEl.className =
    'fixed top-0 right-0 h-full w-full sm:w-[500px] bg-gray-900 border-l border-gray-700/50 shadow-2xl shadow-black/50 z-50 transform translate-x-full transition-transform duration-250 ease-out overflow-hidden';
  drawerEl.innerHTML = '<div id="xai-drawer-content" class="h-full overflow-y-auto custom-scrollbar"></div>';

  document.body.appendChild(backdropEl);
  document.body.appendChild(drawerEl);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen) closeDrawer();
  });
}

/**
 * Render a loyalty progress bar
 */
function renderLoyaltyBar(score) {
  const pct = (score / 10) * 100;
  const color = score <= 3 ? 'from-red-600 to-red-400' : score <= 6 ? 'from-amber-600 to-amber-400' : 'from-emerald-600 to-emerald-400';
  const textColor = score <= 3 ? 'text-red-400' : score <= 6 ? 'text-amber-400' : 'text-emerald-400';

  return `
        <div class="flex items-center gap-3">
            <div class="flex-1 h-2.5 bg-gray-700 rounded-full overflow-hidden">
                <div class="h-full rounded-full bg-gradient-to-r ${color} transition-all duration-700" style="width: ${pct}%"></div>
            </div>
            <span class="font-mono text-sm font-bold ${textColor}">${score}/10</span>
        </div>
    `;
}

/**
 * Get the CTA button styling based on recommendation
 */
function getCtaConfig(recommendation) {
  const rec = recommendation.toLowerCase();
  if (rec.includes('block')) {
    return { bg: 'bg-red-500', hover: 'hover:bg-red-600', icon: '🛑', shadow: 'shadow-red-500/30' };
  } else if (rec.includes('investigate')) {
    return { bg: 'bg-amber-500', hover: 'hover:bg-amber-600', icon: '🔍', shadow: 'shadow-amber-500/30' };
  } else if (rec.includes('secondary') || rec.includes('review')) {
    return { bg: 'bg-amber-500', hover: 'hover:bg-amber-600', icon: '👤', shadow: 'shadow-amber-500/30' };
  } else if (rec.includes('approve')) {
    return { bg: 'bg-emerald-500', hover: 'hover:bg-emerald-600', icon: '✅', shadow: 'shadow-emerald-500/30' };
  } else if (rec.includes('exchange') || rec.includes('process')) {
    return { bg: 'bg-blue-500', hover: 'hover:bg-blue-600', icon: '🔄', shadow: 'shadow-blue-500/30' };
  }
  return { bg: 'bg-gray-600', hover: 'hover:bg-gray-700', icon: '📋', shadow: 'shadow-gray-500/30' };
}

/**
 * Open the drawer with order-specific Audit Trace content
 */
export function openDrawer(order) {
  if (!drawerEl || !backdropEl) return;

  const risk = getRiskConfig(order.riskStatus);
  const edgeCase = getEdgeCaseTag(order.orderId);
  const absVariance = order.variance;
  const cta = getCtaConfig(order.recommendation);

  const content = drawerEl.querySelector('#xai-drawer-content');
  content.innerHTML = `
    <div class="flex flex-col h-full">
      <!-- ═══ Header ═══ -->
      <div class="flex-shrink-0 px-6 py-5 border-b border-gray-800 bg-gray-900/95">
        <div class="flex items-center justify-between mb-4">
          <div class="flex items-center gap-3">
            <div class="flex items-center justify-center w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/20">
              <svg class="w-5 h-5 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
              </svg>
            </div>
            <div>
              <h2 class="text-base font-bold text-white">Audit Trace</h2>
              <p class="text-xs text-gray-500">AI Sentinel Reasoning Engine</p>
            </div>
          </div>
          <button id="drawer-close-btn"
            class="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-cyan-500/40">
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <!-- Order ID + Risk Badge + Edge Case -->
        <div class="flex items-center justify-between flex-wrap gap-2">
          <div class="flex items-center gap-2">
            <span class="font-mono text-lg font-bold text-white">${order.orderId}</span>
            ${edgeCase ? `
              <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider
                ${edgeCase.color === 'cyan' ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/30' : ''}
                ${edgeCase.color === 'red' ? 'bg-red-500/15 text-red-400 border border-red-500/30' : ''}
                ${edgeCase.color === 'amber' ? 'bg-amber-500/15 text-amber-400 border border-amber-500/30' : ''}
              ">${edgeCase.icon} ${edgeCase.label}</span>
            ` : ''}
          </div>
          <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold border
            ${risk.bg} ${risk.text} ${risk.border}" style="box-shadow: 0 0 10px ${risk.neon}25">
            <span class="w-1.5 h-1.5 rounded-full ${risk.dot}" style="box-shadow: 0 0 4px ${risk.neon}"></span>
            ${risk.label} RISK
          </span>
        </div>
      </div>

      <!-- ═══ Body ═══ -->
      <div class="flex-1 overflow-y-auto px-6 py-5 space-y-5 custom-scrollbar">

        <!-- Shipment Details -->
        <div class="rounded-xl bg-gray-800/50 border border-gray-700/40 p-4">
          <h3 class="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-3">Shipment Details</h3>
          <div class="grid grid-cols-2 gap-3">
            <div>
              <span class="text-[10px] text-gray-500 uppercase tracking-wider">Item</span>
              <p class="text-sm font-medium text-white mt-0.5">${order.item}</p>
            </div>
            <div>
              <span class="text-[10px] text-gray-500 uppercase tracking-wider">SKU</span>
              <p class="font-mono text-sm font-medium text-gray-300 mt-0.5">${order.skuId}</p>
            </div>
            <div>
              <span class="text-[10px] text-gray-500 uppercase tracking-wider">Standard Wt.</span>
              <p class="font-mono text-sm font-semibold text-white mt-0.5">${order.standardWeight.toFixed(2)} kg</p>
            </div>
            <div>
              <span class="text-[10px] text-gray-500 uppercase tracking-wider">Recorded Wt.</span>
              <p class="font-mono text-sm font-semibold text-white mt-0.5">${order.recordedWeight.toFixed(3)} kg</p>
            </div>
            <div>
              <span class="text-[10px] text-gray-500 uppercase tracking-wider">Claim Type</span>
              <p class="text-sm font-medium text-white mt-0.5">${order.claimType}</p>
            </div>
            <div>
              <span class="text-[10px] text-gray-500 uppercase tracking-wider">Unit Cost</span>
              <p class="font-mono text-sm font-semibold text-white mt-0.5">$${order.unitCost.toFixed(2)}</p>
            </div>
          </div>
        </div>

        <!-- Variance Gauge -->
        <div class="rounded-xl bg-gray-800/50 border border-gray-700/40 p-4">
          <h3 class="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-3">Weight Variance</h3>
          <div class="flex items-center gap-4">
            <div class="flex-shrink-0 w-20 h-20 rounded-full border-4 ${absVariance >= 10 ? 'border-red-500' : absVariance >= 5 ? 'border-amber-500' : 'border-emerald-500'
    } flex items-center justify-center" style="box-shadow: 0 0 16px ${absVariance >= 10 ? '#ef444430' : absVariance >= 5 ? '#f59e0b30' : '#10b98130'
    }">
              <span class="font-mono text-lg font-bold ${absVariance >= 10 ? 'text-red-400' : absVariance >= 5 ? 'text-amber-400' : 'text-emerald-400'
    }">${order.varianceDisplay}</span>
            </div>
            <div class="flex-1">
              <div class="w-full h-2.5 bg-gray-700 rounded-full overflow-hidden">
                <div class="h-full rounded-full transition-all duration-700 ${absVariance >= 10
      ? 'bg-gradient-to-r from-red-600 to-red-400'
      : absVariance >= 5
        ? 'bg-gradient-to-r from-amber-600 to-amber-400'
        : 'bg-gradient-to-r from-emerald-600 to-emerald-400'
    }" style="width: ${Math.min(absVariance * 2.5, 100)}%"></div>
              </div>
              <div class="flex justify-between mt-1.5 text-[9px] text-gray-600 font-mono">
                <span>0%</span>
                <span class="text-amber-600">5% threshold</span>
                <span>40%</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Loyalty Score -->
        <div class="rounded-xl bg-gray-800/50 border border-gray-700/40 p-4">
          <h3 class="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-3">Customer Loyalty Score</h3>
          ${renderLoyaltyBar(order.loyaltyScore)}
        </div>

        <!-- ═══ ANALYSIS SUMMARY — Primary Reasoning ═══ -->
        <div class="rounded-xl border-2 ${order.riskStatus === 'High'
      ? 'border-red-500/40 bg-red-500/5'
      : order.riskStatus === 'Medium'
        ? 'border-amber-500/40 bg-amber-500/5'
        : 'border-emerald-500/40 bg-emerald-500/5'
    } p-5">
          <div class="flex items-center gap-2 mb-3">
            <svg class="w-5 h-5 ${order.riskStatus === 'High' ? 'text-red-400' : order.riskStatus === 'Medium' ? 'text-amber-400' : 'text-emerald-400'
    }" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
            </svg>
            <h3 class="text-sm font-bold ${order.riskStatus === 'High' ? 'text-red-400' : order.riskStatus === 'Medium' ? 'text-amber-400' : 'text-emerald-400'
    }">AI Analysis Summary</h3>
          </div>
          <p class="text-sm ${order.riskStatus === 'High' ? 'text-red-300/90' : order.riskStatus === 'Medium' ? 'text-amber-300/90' : 'text-emerald-300/90'
    } leading-relaxed">${order.analysisSummary}</p>
        </div>
      </div>

      <!-- ═══ Footer — CTA Button ═══ -->
      <div class="flex-shrink-0 px-6 py-5 border-t border-gray-800 bg-gray-900/95">
        <button
          class="w-full py-3.5 rounded-xl text-sm font-extrabold uppercase tracking-wider text-white
                 ${cta.bg} ${cta.hover} shadow-lg ${cta.shadow}
                 transition-all duration-200 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-cyan-500"
          id="drawer-cta-btn"
        >
          ${cta.icon}&nbsp;&nbsp;${order.recommendation}
        </button>
        <p class="text-center text-[10px] text-gray-600 mt-2 uppercase tracking-wider">AI-recommended action</p>
      </div>
    </div>
  `;

  // Close button
  content.querySelector('#drawer-close-btn').addEventListener('click', closeDrawer);

  // CTA button feedback
  const ctaBtn = content.querySelector('#drawer-cta-btn');
  if (ctaBtn) {
    ctaBtn.addEventListener('click', () => {
      ctaBtn.innerHTML = '✓&nbsp;&nbsp;Action Recorded';
      ctaBtn.classList.remove(cta.bg, cta.hover);
      ctaBtn.classList.add('bg-gray-600', 'cursor-default');
      ctaBtn.disabled = true;
    });
  }

  // Show drawer
  backdropEl.classList.remove('hidden');
  requestAnimationFrame(() => {
    backdropEl.classList.remove('opacity-0');
    backdropEl.classList.add('opacity-100');
    drawerEl.classList.remove('translate-x-full');
    drawerEl.classList.add('translate-x-0');
  });
  isOpen = true;
  document.body.classList.add('overflow-hidden');
}

/**
 * Close the XAI drawer
 */
export function closeDrawer() {
  if (!drawerEl || !backdropEl) return;

  drawerEl.classList.remove('translate-x-0');
  drawerEl.classList.add('translate-x-full');
  backdropEl.classList.remove('opacity-100');
  backdropEl.classList.add('opacity-0');

  setTimeout(() => {
    backdropEl.classList.add('hidden');
  }, 200);

  isOpen = false;
  document.body.classList.remove('overflow-hidden');
}
