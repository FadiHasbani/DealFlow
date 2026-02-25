interface KPICardProps {
  title: string;
  value: string;
  trend?: string;
  trendUp?: boolean;
  label?: string;
  labelColor?: string;
  subtitle?: string;
}

export default function DealFinancialsPage() {
  return (
    <div className="flex flex-col lg:flex-row gap-6">
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col gap-6 min-w-0">

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <KPICard title="Current Revenue (ARR)" value="$2.4M" trend="+12%" trendUp />
          <KPICard title="Gross Margin" value="78%" trend="+4%" trendUp />
          <KPICard title="Burn Rate (Monthly)" value="$145k" label="Stable" labelColor="text-amber-500 bg-amber-500/10" />
          <KPICard title="Runway" value="14 Mo" subtitle="At current burn" />
        </div>

        {/* Main Chart Section */}
        <div className="bg-white dark:bg-surface-dark rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm p-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Revenue & Growth Forecast</h3>
              <p className="text-sm text-slate-500">5-Year projection based on current traction.</p>
            </div>
            {/* Scenario Toggle */}
            <div className="flex bg-slate-100 dark:bg-[#111318] p-1 rounded-lg">
              <button className="px-4 py-1.5 text-sm font-medium rounded-md text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors">Downside</button>
              <button className="px-4 py-1.5 text-sm font-medium rounded-md bg-white dark:bg-[#282e39] text-primary shadow-sm">Base Case</button>
              <button className="px-4 py-1.5 text-sm font-medium rounded-md text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors">Upside</button>
            </div>
          </div>
          {/* Chart Placeholder */}
          <div className="relative w-full h-80 bg-gradient-to-b from-slate-50 to-white dark:from-[#111318] dark:to-[#1a2230] rounded-lg border border-slate-100 dark:border-slate-800 p-4 flex items-end justify-between gap-2 overflow-hidden">
            {/* Simple SVG Chart Representation */}
            <svg className="absolute inset-0 w-full h-full p-4 pointer-events-none" preserveAspectRatio="none" viewBox="0 0 800 300">
              {/* Grid Lines */}
              {[250, 190, 130, 70].map(y => (
                <line key={y} className="text-slate-200 dark:text-slate-700" stroke="currentColor" strokeDasharray="4" x1="0" x2="800" y1={y} y2={y}></line>
              ))}
              {/* Data Line */}
              <path d="M0,250 C100,240 200,220 300,180 C400,140 500,100 800,40" fill="none" stroke="#135bec" strokeWidth="3"></path>
              {/* Gradient Fill under line */}
              <defs>
                <linearGradient id="gradientFill" x1="0%" x2="0%" y1="0%" y2="100%">
                  <stop offset="0%" style={{ stopColor: "#135bec", stopOpacity: 0.2 }}></stop>
                  <stop offset="100%" style={{ stopColor: "#135bec", stopOpacity: 0 }}></stop>
                </linearGradient>
              </defs>
              <path d="M0,250 C100,240 200,220 300,180 C400,140 500,100 800,40 V300 H0 Z" fill="url(#gradientFill)"></path>
              {/* Points */}
              {[[0,250], [160,230], [320,175], [480,120], [640,80], [800,40]].map(([x,y], i) => (
                <circle key={i} className="fill-primary" cx={x} cy={y} r="4"></circle>
              ))}
            </svg>
            {/* X Axis Labels */}
            <div className="absolute bottom-2 left-0 w-full flex justify-between px-4 text-xs text-slate-400">
              <span>2022</span>
              <span>2023 (A)</span>
              <span>2024 (E)</span>
              <span>2025 (E)</span>
              <span>2026 (E)</span>
              <span>2027 (E)</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Unit Economics Table */}
          <div className="lg:col-span-2 bg-white dark:bg-surface-dark rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Unit Economics</h3>
              <button className="text-primary text-sm font-medium hover:underline">View Full Sheet</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-slate-500 uppercase bg-slate-50 dark:bg-[#111318]">
                  <tr>
                    <th className="px-6 py-3 font-medium">Metric</th>
                    <th className="px-6 py-3 font-medium text-right">2023 (A)</th>
                    <th className="px-6 py-3 font-medium text-right">2024 (E)</th>
                    <th className="px-6 py-3 font-medium text-right text-primary">2025 (E)</th>
                    <th className="px-6 py-3 font-medium text-right">YoY Growth</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  <TableRow metric="CAC" v23="$350" v24="$320" v25="$280" growth="-12.5%" growthColor="text-emerald-500" />
                  <TableRow metric="LTV" v23="$1,200" v24="$1,450" v25="$1,800" growth="+24.1%" growthColor="text-emerald-500" />
                  <TableRow metric="LTV:CAC" v23="3.4x" v24="4.5x" v25="6.4x" growth="+42%" growthColor="text-emerald-500" />
                  <TableRow metric="ARPU" v23="$85" v24="$92" v25="$105" growth="+14.1%" growthColor="text-emerald-500" />
                  <TableRow metric="Churn Rate" v23="2.1%" v24="1.8%" v25="1.5%" growth="-16.6%" growthColor="text-emerald-500" />
                </tbody>
              </table>
            </div>
          </div>

          {/* Cashflow/Details Card */}
          <div className="bg-white dark:bg-surface-dark rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 flex flex-col h-full">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">Cashflow Analysis</h3>
            <div className="flex-1 flex flex-col justify-center items-center gap-6 mb-4">
              {/* Donut Chart Representation */}
              <div className="relative size-40">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" fill="transparent" r="40" stroke="#282e39" strokeWidth="12"></circle>
                  <circle cx="50" cy="50" fill="transparent" r="40" stroke="#135bec" strokeDasharray="180 251" strokeWidth="12"></circle> {/* 72% */}
                  <circle cx="50" cy="50" fill="transparent" r="40" stroke="#3b82f6" strokeDasharray="50 251" strokeDashoffset="-180" strokeWidth="12"></circle> {/* 20% */}
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-xs text-slate-500">Net Margin</span>
                  <span className="text-xl font-bold text-white">22%</span>
                </div>
              </div>
              <div className="w-full space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <div className="flex items-center gap-2">
                    <div className="size-3 rounded-full bg-primary"></div>
                    <span className="text-slate-500">Operating Expenses</span>
                  </div>
                  <span className="font-medium text-slate-900 dark:text-white">68%</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <div className="flex items-center gap-2">
                    <div className="size-3 rounded-full bg-blue-400"></div>
                    <span className="text-slate-500">COGS</span>
                  </div>
                  <span className="font-medium text-slate-900 dark:text-white">10%</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <div className="flex items-center gap-2">
                    <div className="size-3 rounded-full bg-[#282e39]"></div>
                    <span className="text-slate-500">Profit</span>
                  </div>
                  <span className="font-medium text-slate-900 dark:text-white">22%</span>
                </div>
              </div>
            </div>
            <button className="w-full mt-auto py-2 px-4 rounded-lg bg-slate-100 dark:bg-[#111318] hover:bg-slate-200 dark:hover:bg-[#282e39] text-sm font-medium text-slate-700 dark:text-slate-300 transition-colors flex items-center justify-center gap-2">
              <span className="material-symbols-outlined text-[18px]">visibility</span>
              View Detailed P&L
            </button>
          </div>
        </div>
      </div>

      {/* Right Rail (Recently Viewed) */}
      <aside className="w-full lg:w-80 border-l border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111318] flex flex-col shrink-0">
        <div className="p-6 border-b border-slate-200 dark:border-slate-800">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">Recently Viewed</h3>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          <RecentCard title="GreenTech Solar" subtitle="Series A • Clean Energy" badge="Seed" trend="98%" trendColor="text-emerald-500" icon="solar_power" color="text-purple-400" bg="bg-purple-500/10" />
          <RecentCard title="FinCorp UAE" subtitle="Pre-IPO • Fintech" badge="Late Stage" icon="payments" color="text-blue-400" bg="bg-blue-500/10" />
          <RecentCard title="LogisticsAI" subtitle="Series B • Supply Chain" badge="Growth" trend="112%" trendColor="text-emerald-500" icon="local_shipping" color="text-orange-400" bg="bg-orange-500/10" />
        </div>
        {/* Promo / Insight Card */}
        <div className="p-4 m-4 bg-gradient-to-br from-primary/20 to-primary/5 rounded-xl border border-primary/20">
          <div className="flex items-start gap-3">
            <span className="material-symbols-outlined text-primary">lightbulb</span>
            <div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">Market Insight</h4>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">Fintech valuations in MENA have risen 15% QoQ. TechNova represents a strong entry.</p>
              <a href="#" className="text-xs font-bold text-primary mt-2 inline-block hover:underline">Read Report -&gt;</a>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}

function KPICard({ title, value, trend, trendUp, label, labelColor, subtitle }: KPICardProps) {
  return (
    <div className="bg-white dark:bg-surface-dark p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
      <p className="text-sm text-slate-500 mb-1">{title}</p>
      <div className="flex items-baseline gap-2">
        <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{value}</h3>
        {trend && (
          <span className={`text-xs font-medium ${trendUp ? 'text-emerald-500 bg-emerald-500/10' : ''} px-1.5 py-0.5 rounded flex items-center`}>
            {trendUp && <span className="material-symbols-outlined text-[14px] mr-0.5">trending_up</span>} {trend}
          </span>
        )}
        {label && (
          <span className={`text-xs font-medium ${labelColor} px-1.5 py-0.5 rounded flex items-center`}>
            {label}
          </span>
        )}
        {subtitle && <span className="text-xs text-slate-500">{subtitle}</span>}
      </div>
    </div>
  )
}

interface TableRowProps {
  metric: string;
  v23: string;
  v24: string;
  v25: string;
  growth: string;
  growthColor?: string;
}

function TableRow({ metric, v23, v24, v25, growth, growthColor }: TableRowProps) {
  return (
    <tr className="hover:bg-slate-50 dark:hover:bg-[#282e39]/30 transition-colors">
      <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">{metric}</td>
      <td className="px-6 py-4 text-right text-slate-500">{v23}</td>
      <td className="px-6 py-4 text-right text-slate-500">{v24}</td>
      <td className="px-6 py-4 text-right text-primary font-medium">{v25}</td>
      <td className={`px-6 py-4 text-right ${growthColor}`}>{growth}</td>
    </tr>
  )
}

interface RecentCardProps {
  title: string;
  subtitle: string;
  badge: string;
  trend?: string;
  trendColor?: string;
  icon: string;
  color: string;
  bg: string;
}

function RecentCard({ title, subtitle, badge, trend, trendColor, icon, color, bg }: RecentCardProps) {
  return (
    <div className="group relative flex gap-4 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-[#1a2230] transition-colors cursor-pointer border border-transparent hover:border-slate-200 dark:hover:border-slate-700">
      <div className={`size-12 rounded-lg ${bg} flex items-center justify-center shrink-0`}>
        <span className={`material-symbols-outlined ${color}`}>{icon}</span>
      </div>
      <div className="flex flex-col min-w-0">
        <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate">{title}</h4>
        <p className="text-xs text-slate-500 truncate">{subtitle}</p>
        <div className="flex items-center gap-2 mt-1.5">
          <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-slate-100 dark:bg-[#282e39] text-slate-500 border border-slate-200 dark:border-slate-600">{badge}</span>
          {trend && (
            <span className={`text-[10px] ${trendColor} flex items-center`}>
              <span className="material-symbols-outlined text-[12px] mr-0.5">trending_up</span> {trend}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
