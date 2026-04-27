// Main UI Logic

document.addEventListener('DOMContentLoaded', () => {
    
    // --- Shared Functions ---
    const formatCurrency = (num) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(num);

    const createProjectCard = (project) => `
        <div class="glass-card rounded-2xl overflow-hidden border border-white/5 project-card cursor-pointer flex flex-col h-full">
            <div class="h-32 ${project.imageStr} relative p-4 flex flex-col justify-between">
                <div class="flex justify-between items-start">
                    <span class="bg-surface/80 backdrop-blur text-xs px-2 py-1 rounded text-slate-300 border border-white/10">${project.type}</span>
                    <span class="bg-brand/90 backdrop-blur text-xs px-2 py-1 rounded text-white font-bold">${project.risk} Risk</span>
                </div>
            </div>
            <div class="p-6 flex-1 flex flex-col">
                <h3 class="text-xl font-bold mb-1">${project.name}</h3>
                <p class="text-sm text-slate-400 mb-6 flex items-center">📍 ${project.location}</p>
                
                <div class="grid grid-cols-2 gap-4 mb-6">
                    <div>
                        <p class="text-xs text-slate-500 mb-1">Target ROI</p>
                        <p class="text-xl font-bold text-brand-light">${project.roi}%</p>
                    </div>
                    <div>
                        <p class="text-xs text-slate-500 mb-1">Duration</p>
                        <p class="text-lg font-semibold text-white">${project.duration}</p>
                    </div>
                </div>

                <div class="mt-auto">
                    <div class="flex justify-between text-xs mb-2">
                        <span class="text-slate-400">Funding Progress</span>
                        <span class="text-brand-light font-bold">${project.progress}%</span>
                    </div>
                    <div class="w-full bg-white/10 rounded-full h-2 overflow-hidden">
                        <div class="bg-gradient-to-r from-brand to-brand-light h-2 rounded-full progress-fill" style="width: ${project.progress}%"></div>
                    </div>
                    <button class="w-full mt-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-sm font-semibold transition-colors text-center">View Details</button>
                </div>
            </div>
        </div>
    `;

    // --- Index Page Logic ---
    const featuredContainer = document.getElementById('featured-projects-grid');
    if (featuredContainer) {
        // Show top 3 projects
        featuredContainer.innerHTML = mockProjects.slice(0, 3).map(createProjectCard).join('');
    }

    // --- Projects Page Logic ---
    const fullGridContainer = document.getElementById('full-projects-grid');
    if (fullGridContainer) {
        fullGridContainer.innerHTML = mockProjects.map(createProjectCard).join('');
    }

    // --- Dashboard Page Logic ---
    if (document.getElementById('dash-portfolio')) {
        document.getElementById('dash-portfolio').textContent = formatCurrency(mockPortfolio.totalValue);
        document.getElementById('dash-active').textContent = mockPortfolio.activeInvestments.length;
        document.getElementById('dash-yield').textContent = formatCurrency(mockPortfolio.yieldEarned);

        const tableBody = document.getElementById('dashboard-holdings');
        tableBody.innerHTML = mockPortfolio.activeInvestments.map(inv => `
            <tr class="hover:bg-white/5 transition-colors">
                <td class="p-4 font-semibold text-white">${inv.name}</td>
                <td class="p-4 text-slate-300">${formatCurrency(inv.invested)}</td>
                <td class="p-4 text-brand-light font-medium">${formatCurrency(inv.current)}</td>
                <td class="p-4 text-slate-300">${inv.roi}</td>
                <td class="p-4"><span class="px-2 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded text-xs">${inv.status}</span></td>
            </tr>
        `).join('');
    }

    // --- Corporate Calculator Logic ---
    const calcBill = document.getElementById('calc-bill');
    if (calcBill) {
        const calcSpace = document.getElementById('calc-space');
        const outSize = document.getElementById('out-size');
        const outSavings = document.getElementById('out-savings');
        
        const valBill = document.getElementById('calc-bill-val');
        const valSpace = document.getElementById('calc-space-val');

        const updateCalculator = () => {
            const bill = parseInt(calcBill.value);
            const space = parseInt(calcSpace.value);

            valBill.textContent = `$${bill.toLocaleString()} / mo`;
            valSpace.textContent = `${space.toLocaleString()} sq ft`;

            // Mock calculations
            // Assume 1 kW per 100 sq ft
            const maxKw = space / 100;
            // Assume $1000 bill requires ~50kW
            const neededKw = (bill / 1000) * 50;
            
            const actualKw = Math.min(maxKw, neededKw);
            outSize.textContent = `${Math.round(actualKw)} kW`;

            // Savings: 80% of bill over 20 years (mock math)
            const annualSavings = (bill * 0.8) * 12;
            const lifetimeSavings = annualSavings * 20;

            outSavings.textContent = formatCurrency(lifetimeSavings);
        };

        calcBill.addEventListener('input', updateCalculator);
        calcSpace.addEventListener('input', updateCalculator);
        updateCalculator(); // init
    }
});