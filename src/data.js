// ─────────────────────────────────────────────────────
// Data Layer — loads from local auditResults.json
// Normalizes API field names to camelCase for the UI
// ─────────────────────────────────────────────────────
import auditResults from './data/auditResults.json';

// ─────────────────────────────────────────────────────
// Normalize JSON records into the format the UI expects
// ─────────────────────────────────────────────────────
export const orders = auditResults.map((r) => {
    const varianceStr = r.Variance_Percent.replace('%', '');
    const varianceNum = parseFloat(varianceStr);

    return {
        orderId: r.Order_ID,
        skuId: r.SKU_ID,
        item: r.Item,
        standardWeight: r.Standard_Weight_KG,
        recordedWeight: r.Recorded_Weight_KG,
        variance: Math.abs(varianceNum),
        varianceRaw: varianceNum,
        varianceDisplay: r.Variance_Percent,
        claimType: r.Claim_Type,
        riskStatus: r.Risk_Status,
        analysisSummary: r.Analysis_Summary,
        recommendation: r.Recommendation,
        loyaltyScore: r.Loyalty_Score,
        unitCost: r.Unit_Cost_USD,
    };
});

// ─────────────────────────────────────────────────────
// Computed KPIs
// ─────────────────────────────────────────────────────
export const KPI = {
    totalFraudPrevented: 610,
    auditEfficiencyReduction: 70,
    capitalAtRisk: orders
        .filter((o) => o.riskStatus === 'High')
        .reduce((sum, o) => sum + o.unitCost, 0),
    highRiskCount: orders.filter((o) => o.riskStatus === 'High').length,
    mediumRiskCount: orders.filter((o) => o.riskStatus === 'Medium').length,
    totalOrders: orders.length,
};

/**
 * Edge-case tag for special orders
 */
export function getEdgeCaseTag(orderId) {
    const tags = {
        'ORD-90001': { label: 'FRAUD DEFEAT', color: 'cyan', icon: '🛡️' },
        'ORD-90010': { label: 'ANOMALY DETECTION', color: 'red', icon: '🔬' },
        'ORD-90008': { label: 'HUMAN-IN-THE-LOOP', color: 'amber', icon: '👤' },
    };
    return tags[orderId] || null;
}

/**
 * Get risk status badge config
 */
export function getRiskConfig(status) {
    const configs = {
        High: {
            bg: 'bg-red-500/15',
            text: 'text-red-400',
            border: 'border-red-500/40',
            dot: 'bg-red-400',
            label: 'HIGH',
            glow: 'shadow-red-500/20',
            neon: '#ef4444',
        },
        Medium: {
            bg: 'bg-amber-500/15',
            text: 'text-amber-400',
            border: 'border-amber-500/40',
            dot: 'bg-amber-400',
            label: 'MEDIUM',
            glow: 'shadow-amber-500/20',
            neon: '#f59e0b',
        },
        Low: {
            bg: 'bg-emerald-500/15',
            text: 'text-emerald-400',
            border: 'border-emerald-500/40',
            dot: 'bg-emerald-400',
            label: 'LOW',
            glow: 'shadow-emerald-500/20',
            neon: '#10b981',
        },
    };
    return configs[status] || configs.Low;
}
