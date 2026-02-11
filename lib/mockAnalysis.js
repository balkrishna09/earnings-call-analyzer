/**
 * Mock analysis result for demo purposes
 * This is used when API keys are not available or quota is exceeded
 */
export function getMockAnalysis() {
    return {
        sentiment: 'optimistic',
        confidence: 'high',
        keyPositives: [
            'Revenue grew 18% year-over-year to $2.4 billion, driven by exceptional demand in cloud computing division (CEO: "pleased to report another strong quarter")',
            'Operating margins improved to 24%, up from 21% last quarter, benefiting from economies of scale',
            'New AI platform launched and onboarded 500 enterprise customers in first month',
            'European expansion progressing ahead of schedule with two new data centers online',
            'Strategic partnership with leading manufacturers accelerating supply chain efficiency'
        ],
        keyConcerns: [
            'Component shortages continue to impact hardware division revenue and delivery timelines',
            'Increased pricing pressure in competitive SMB segment affecting margin targets',
            'Regulatory uncertainty in international markets requiring adjustment to expansion timeline',
            'Capacity constraints may limit ability to meet Q1 2025 demand projections'
        ],
        forwardGuidance: {
            revenue: 'Q1 2025: $2.5-2.6 billion (15-20% YoY growth). CEO expressed confidence in maintaining growth trajectory.',
            margin: 'Full-year operating margin target: 25-26%. CFO emphasized continued margin expansion from scale effects.',
            capex: '$800 million projected for upcoming year, primarily focused on infrastructure expansion and R&D investments.'
        },
        capacityUtilization: 'Manufacturing capacity currently at 87%, up from 82% last quarter. Management expects to reach 92% utilization by mid-2025 as Austin facility ramps to full production. (CFO: "We expect to reach 92% utilization by mid-2025")',
        growthInitiatives: [
            'AI Platform Launch: New enterprise AI platform onboarded 500 customers in first month, establishing strong early market position',
            'European Market Expansion: Two new data centers came online ahead of schedule, enabling accelerated regional growth',
            'Supply Chain Optimization: Strategic manufacturing partnerships improving efficiency and reducing component sourcing risks'
        ]
    };
}
