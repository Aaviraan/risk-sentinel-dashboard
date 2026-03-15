// ─────────────────────────────────────────────────────
// Risk Sentinel — Main Entry Point
// ─────────────────────────────────────────────────────
import './style.css';
import { fetchOrders } from './api.js';
import { renderKPIHeader } from './components/kpiHeader.js';
import { renderRiskTable } from './components/riskTable.js';
import { initDrawer, openDrawer } from './components/xaiDrawer.js';

async function init() {
    initDrawer();

    // Set last sync time
    const syncEl = document.getElementById('last-sync-time');
    if (syncEl) {
        syncEl.textContent = new Date().toLocaleString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
        });
    }

    // Fetch order data from local JSON
    const { orders } = await fetchOrders();

    // Render KPI Header
    const kpiContainer = document.getElementById('kpi-header');
    if (kpiContainer) renderKPIHeader(kpiContainer);

    // Render Risk Table
    const tableContainer = document.getElementById('risk-table-section');
    if (tableContainer) {
        renderRiskTable(tableContainer, orders, (order) => openDrawer(order));
    }
}

init().catch((err) => console.error('[Sentinel] Init failed:', err));
