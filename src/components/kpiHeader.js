import { KPI } from '../data.js';

/**
 * Render the global KPI header with animated counters
 * Now includes "Capital at Risk" KPI
 */
export function renderKPIHeader(container) {
  container.innerHTML = `
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">

      <!-- ══════ Total Fraud Prevented ══════ -->
      <div class="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900 via-gray-800/80 to-gray-900 border-2 border-cyan-500/40 p-6 transition-all duration-300 hover:border-cyan-400/60 animate-pulse-glow shadow-lg shadow-cyan-500/10">
        <div class="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-cyan-500/5 to-transparent"></div>
        <div class="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl -translate-y-8 translate-x-8"></div>
        <div class="relative z-10">
          <div class="flex items-center gap-3 mb-3">
            <div class="flex items-center justify-center w-11 h-11 rounded-xl bg-cyan-500/15 border border-cyan-500/30 shadow-inner shadow-cyan-500/10">
              <svg class="w-6 h-6 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
              </svg>
            </div>
            <span class="text-xs font-bold uppercase tracking-wider text-cyan-300/80">Total Fraud Prevented</span>
          </div>
          <div class="flex items-baseline gap-1">
            <span class="text-5xl font-extrabold font-mono text-white drop-shadow-lg" id="kpi-fraud-counter">$0</span>
          </div>
          <p class="text-xs text-cyan-400/60 mt-2 font-medium">Cumulative savings from flagged anomalies</p>
        </div>
      </div>

      <!-- ══════ Capital at Risk ══════ -->
      <div class="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800 border border-red-500/30 p-6 transition-all duration-300 hover:border-red-400/50 hover:shadow-lg hover:shadow-red-500/10">
        <div class="absolute inset-0 bg-gradient-to-br from-red-500/5 to-transparent"></div>
        <div class="absolute bottom-0 right-0 w-24 h-24 bg-red-500/5 rounded-full blur-2xl translate-y-6 translate-x-6"></div>
        <div class="relative z-10">
          <div class="flex items-center gap-3 mb-3">
            <div class="flex items-center justify-center w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/25">
              <svg class="w-5 h-5 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
              </svg>
            </div>
            <span class="text-xs font-bold uppercase tracking-wider text-red-300/80">Capital at Risk</span>
          </div>
          <div class="flex items-baseline gap-1">
            <span class="text-4xl font-extrabold font-mono text-red-400" id="kpi-risk-counter">$0</span>
          </div>
          <p class="text-xs text-red-400/50 mt-2 font-medium">${KPI.highRiskCount} high-risk orders flagged</p>
        </div>
      </div>

      <!-- ══════ Audit Efficiency ══════ -->
      <div class="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800 border border-gray-700/50 p-6 transition-all duration-300 hover:border-emerald-500/30">
        <div class="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        <div class="relative z-10">
          <div class="flex items-center gap-3 mb-3">
            <div class="flex items-center justify-center w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
              <svg class="w-5 h-5 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/>
              </svg>
            </div>
            <span class="text-xs font-semibold uppercase tracking-wider text-gray-400">Audit Efficiency</span>
          </div>
          <div class="flex items-baseline gap-1">
            <span class="text-4xl font-bold font-mono text-emerald-400" id="kpi-efficiency-counter">0%</span>
          </div>
          <p class="text-xs text-gray-500 mt-2">Reduction in manual review time</p>
        </div>
      </div>

      <!-- ══════ Orders Scanned ══════ -->
      <div class="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800 border border-gray-700/50 p-6 transition-all duration-300 hover:border-violet-500/30">
        <div class="absolute inset-0 bg-gradient-to-br from-violet-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        <div class="relative z-10">
          <div class="flex items-center gap-3 mb-3">
            <div class="flex items-center justify-center w-10 h-10 rounded-xl bg-violet-500/10 border border-violet-500/20">
              <svg class="w-5 h-5 text-violet-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/>
              </svg>
            </div>
            <span class="text-xs font-semibold uppercase tracking-wider text-gray-400">Orders Scanned</span>
          </div>
          <div class="flex items-baseline gap-1">
            <span class="text-4xl font-bold font-mono text-violet-400" id="kpi-orders-counter">0</span>
            <span class="text-sm text-gray-500 ml-1">/ ${KPI.totalOrders}</span>
          </div>
          <p class="text-xs text-gray-500 mt-2">AI-audited shipments today</p>
        </div>
      </div>
    </div>
  `;

  // Animate all counters
  animateCounter('kpi-fraud-counter', KPI.totalFraudPrevented, '$');
  animateCounter('kpi-risk-counter', Math.round(KPI.capitalAtRisk * 100) / 100, '$', '', true);
  animateCounter('kpi-efficiency-counter', KPI.auditEfficiencyReduction, '', '%');
  animateCounter('kpi-orders-counter', KPI.totalOrders, '');
}

/**
 * Animate a counter from 0 to target value
 */
function animateCounter(elementId, target, prefix = '', suffix = '', isDecimal = false) {
  const el = document.getElementById(elementId);
  if (!el) return;

  const duration = 1400;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);

    let current;
    if (isDecimal) {
      current = (eased * target).toFixed(2);
    } else {
      current = Math.round(eased * target);
    }

    const display = typeof current === 'string' ? current : current.toLocaleString();
    el.textContent = `${prefix}${display}${suffix}`;

    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }

  requestAnimationFrame(update);
}
