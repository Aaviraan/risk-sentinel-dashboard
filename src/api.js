import { orders, KPI } from './data.js';

export async function fetchOrders() {
    console.info(`[Sentinel] Loaded ${orders.length} audit records. Capital at Risk: $${KPI.capitalAtRisk.toFixed(2)}`);
    return { orders, kpi: KPI, source: 'local' };
}
