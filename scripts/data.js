// Mock Data for SolarFi Prototype

const mockProjects = [
    {
        id: "p1",
        name: "Amazon Logistics Hub Roof",
        location: "Nevada, USA",
        roi: 11.2,
        duration: "48 Months",
        progress: 85,
        totalRequired: 1500000,
        risk: "Low",
        type: "Commercial",
        imageStr: "bg-gradient-to-br from-blue-900 to-slate-800"
    },
    {
        id: "p2",
        name: "DataCenter Solar Array Phase II",
        location: "Frankfurt, Germany",
        roi: 9.8,
        duration: "36 Months",
        progress: 42,
        totalRequired: 3200000,
        risk: "Low",
        type: "Tech",
        imageStr: "bg-gradient-to-br from-emerald-900 to-slate-900"
    },
    {
        id: "p3",
        name: "Agri-Solar Farm Delta",
        location: "Andalusia, Spain",
        roi: 14.5,
        duration: "60 Months",
        progress: 100,
        totalRequired: 800000,
        risk: "Medium",
        type: "Utility",
        imageStr: "bg-gradient-to-br from-amber-900 to-stone-900"
    },
    {
        id: "p4",
        name: "Metro Station Canopy",
        location: "Tokyo, Japan",
        roi: 8.5,
        duration: "24 Months",
        progress: 15,
        totalRequired: 5000000,
        risk: "Very Low",
        type: "Infrastructure",
        imageStr: "bg-gradient-to-br from-purple-900 to-slate-800"
    },
    {
        id: "p5",
        name: "Desalination Plant Power",
        location: "Dubai, UAE",
        roi: 12.0,
        duration: "48 Months",
        progress: 60,
        totalRequired: 2500000,
        risk: "Medium",
        type: "Industrial",
        imageStr: "bg-gradient-to-br from-cyan-900 to-slate-900"
    },
    {
        id: "p6",
        name: "University Campus Grid",
        location: "Texas, USA",
        roi: 10.1,
        duration: "36 Months",
        progress: 95,
        totalRequired: 1100000,
        risk: "Low",
        type: "Institutional",
        imageStr: "bg-gradient-to-br from-rose-900 to-slate-900"
    }
];

const mockPortfolio = {
    totalValue: 45500.00,
    invested: 41000.00,
    yieldEarned: 4500.00,
    activeInvestments: [
        { name: "Amazon Logistics Hub Roof", invested: 15000, current: 16800, roi: "11.2%", status: "Active" },
        { name: "Agri-Solar Farm Delta", invested: 10000, current: 11450, roi: "14.5%", status: "Generating" },
        { name: "University Campus Grid", invested: 16000, current: 17250, roi: "10.1%", status: "Active" }
    ]
};