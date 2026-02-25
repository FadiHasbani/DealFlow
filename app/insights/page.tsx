import Link from 'next/link';

export default function InsightsPage() {
  return (
    <div className="flex h-screen w-full flex-row overflow-hidden bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100">
      {/* SideNavBar - specific to this dashboard view per Screen 9 */}
      <div className="hidden md:flex flex-col w-64 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-background-dark h-full justify-between p-4 flex-shrink-0">
        <div className="flex flex-col gap-6">
          {/* Brand */}
          <div className="flex items-center gap-3 px-2">
            <div className="flex items-center justify-center size-10 rounded-xl bg-primary text-white">
              <span className="material-symbols-outlined filled">bar_chart</span>
            </div>
            <div className="flex flex-col">
              <h1 className="text-slate-900 dark:text-white text-base font-bold leading-tight">Invest UAE</h1>
              <span className="text-xs font-medium text-primary px-1.5 py-0.5 rounded bg-primary/10 w-fit">Pro Member</span>
            </div>
          </div>
          {/* Navigation */}
          <nav className="flex flex-col gap-2">
            <Link href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-primary text-white group">
              <span className="material-symbols-outlined filled text-[20px]">dashboard</span>
              <span className="text-sm font-medium">Dashboard</span>
            </Link>
            <Link href="/deals" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors group">
              <span className="material-symbols-outlined text-[20px]">cases</span>
              <span className="text-sm font-medium">Deals</span>
            </Link>
            <Link href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors group">
              <span className="material-symbols-outlined text-[20px]">pie_chart</span>
              <span className="text-sm font-medium">Portfolio</span>
            </Link>
            <Link href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors group">
              <span className="material-symbols-outlined text-[20px]">lightbulb</span>
              <span className="text-sm font-medium">Intelligence</span>
            </Link>
          </nav>
        </div>
        <div className="flex flex-col gap-4">
          {/* Settings & Profile */}
          <nav className="flex flex-col gap-2 border-t border-slate-200 dark:border-slate-800 pt-4">
            <Link href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors group">
              <span className="material-symbols-outlined text-[20px]">settings</span>
              <span className="text-sm font-medium">Settings</span>
            </Link>
            <Link href="#" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors group">
              <span className="material-symbols-outlined text-[20px]">help</span>
              <span className="text-sm font-medium">Support</span>
            </Link>
          </nav>
          <button className="flex w-full cursor-pointer items-center justify-center rounded-lg h-10 bg-primary/10 hover:bg-primary/20 text-primary text-sm font-bold transition-colors">
            New Deal Request
          </button>
          <div className="flex items-center gap-3 px-2 pt-2">
            <div className="size-9 rounded-full bg-slate-500 bg-cover bg-center" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCDKp1T7XSL9RjTmMYMRxvTD4qJIe1Ef04QzgbARl3SYezr6Oh-w0psDJo5PCJbsMWDfo5G33z9ZMPYjsB1Tnmcv21Xw_1JEqdE_kQdjHS_Ij9CzOgHxhwyGUZ1Sm1FsZE3s7slZ4uAk4kYKSESV2irN9q7iaML1gsQW6PW_g00B6Dh3HjGpa4609DiyKreG-8dWq8BjgZcR-Q9kUA02BHPdYnZ22-MeudAmd-hERRgPyNxJ4udQOoHCXdiq8OdeTo43IGT2yEHdi4I")' }}></div>
            <div className="flex flex-col overflow-hidden">
              <span className="text-sm font-semibold truncate text-slate-900 dark:text-white">Omar Al-Fayed</span>
              <span className="text-xs text-slate-500 dark:text-slate-400 truncate">omar@falconvc.ae</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-1 flex-col h-full overflow-hidden bg-background-light dark:bg-background-dark relative">
        {/* Header */}
        <header className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-background-dark px-6 py-3 flex-shrink-0 z-10">
          <div className="flex items-center gap-6">
            <h2 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white hidden sm:block">Market Intelligence</h2>
            {/* Search */}
            <div className="relative hidden lg:block w-96">
              <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-slate-400">
                <span className="material-symbols-outlined text-[20px]">search</span>
              </div>
              <input className="block w-full rounded-lg border-0 bg-slate-100 dark:bg-slate-800 py-2 pl-10 pr-4 text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-slate-400 focus:ring-1 focus:ring-primary sm:text-sm" placeholder="Search companies, tickers, or reports..." type="text"/>
            </div>
          </div>
          <div className="flex items-center gap-4">
            {/* Ticker */}
            <div className="hidden xl:flex items-center gap-6 mr-4 border-r border-slate-200 dark:border-slate-800 pr-6">
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Market Open</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <span className="text-slate-500 dark:text-slate-400">AED/USD</span>
                <span className="font-mono font-medium text-slate-900 dark:text-white">3.67</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <span className="text-slate-500 dark:text-slate-400">DFMGI</span>
                <span className="font-mono font-medium text-emerald-500">+1.2%</span>
              </div>
            </div>
            {/* Actions */}
            <button className="p-2 text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-primary transition-colors relative">
              <span className="material-symbols-outlined filled text-[24px]">notifications</span>
              <span className="absolute top-2 right-2 size-2 bg-red-500 rounded-full border-2 border-white dark:border-background-dark"></span>
            </button>
            <button className="p-2 text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-primary transition-colors">
              <span className="material-symbols-outlined text-[24px]">chat_bubble</span>
            </button>
          </div>
        </header>

        {/* Dashboard Content Scrollable Area */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8 scroll-smooth">
          <div className="mx-auto max-w-[1400px] flex flex-col gap-8">
            {/* Hero Section */}
            <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Main Story */}
              <div className="lg:col-span-2 relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/90 to-blue-900 p-8 flex flex-col justify-end min-h-[320px] group">
                {/* Abstract Background Pattern */}
                <div className="absolute inset-0 z-0 opacity-20 mix-blend-overlay bg-[url('https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200')] bg-cover bg-center"></div>
                <div className="relative z-10 flex flex-col gap-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="bg-white/20 backdrop-blur-sm text-white text-xs font-bold px-2 py-1 rounded uppercase tracking-wider">Weekly Highlight</span>
                    <span className="text-white/80 text-xs font-medium">Oct 14 - Oct 20</span>
                  </div>
                  <h2 className="text-white text-3xl md:text-4xl font-bold leading-tight max-w-2xl">
                    Series A funding in Dubai hits a 3-year high with over $450M deployed
                  </h2>
                  <p className="text-blue-100 text-base md:text-lg max-w-xl line-clamp-2">
                    Driven by a surge in Fintech and Logistics sectors, early-stage capital deployment sees a significant uptick compared to 2023.
                  </p>
                  <div className="mt-4 flex gap-4">
                    <button className="bg-white text-primary hover:bg-blue-50 px-5 py-2.5 rounded-lg text-sm font-bold transition-colors shadow-sm">
                      Read Full Report
                    </button>
                    <button className="flex items-center gap-2 text-white hover:text-blue-200 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors">
                      <span className="material-symbols-outlined text-[20px]">bookmark</span>
                      Save for Later
                    </button>
                  </div>
                </div>
              </div>
              {/* Quick Stats Cards Vertical Stack */}
              <div className="grid grid-rows-3 gap-4 h-full">
                <StatCard title="YoY Growth" value="+15%" trend="2.1%" icon="monitoring" />
                <StatCard title="New Deals Pipeline" value="24" subtitle="Verified this week" icon="folder_open" />
                <StatCard title="Top Sector (Vol)" value="Fintech" badge="High Demand" icon="account_balance" />
              </div>
            </section>

            {/* Sector Performance Charts */}
            <section className="flex flex-col gap-4">
              <div className="flex items-center justify-between px-1">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Sector Performance</h3>
                <div className="flex gap-2">
                  <button className="px-3 py-1.5 rounded-lg bg-white dark:bg-slate-800 text-xs font-medium text-slate-700 dark:text-slate-300 shadow-sm border border-slate-200 dark:border-transparent">1W</button>
                  <button className="px-3 py-1.5 rounded-lg bg-primary text-xs font-medium text-white shadow-sm">1M</button>
                  <button className="px-3 py-1.5 rounded-lg bg-white dark:bg-slate-800 text-xs font-medium text-slate-700 dark:text-slate-300 shadow-sm border border-slate-200 dark:border-transparent">3M</button>
                  <button className="px-3 py-1.5 rounded-lg bg-white dark:bg-slate-800 text-xs font-medium text-slate-700 dark:text-slate-300 shadow-sm border border-slate-200 dark:border-transparent">YTD</button>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <ChartCard title="SME Growth Index" value="+4.2%" badge="+0.8% (30d)" type="line" />
                <ChartCard title="Real Estate Vol (AED)" value="1.2B" badge="+12% Q3" type="bar" />
                <ChartCard title="VC Capital Deployed" value="$85M" badge="-2.5% YTD" badgeColor="text-red-500 bg-red-500/10" type="area" />
              </div>
            </section>

            {/* Editorial / Insights Grid */}
            <section className="flex flex-col gap-4 pb-8">
              <div className="flex items-center justify-between px-1">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Expert Insights</h3>
                <a href="#" className="text-sm font-medium text-primary hover:text-blue-400 flex items-center gap-1">
                  View all <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </a>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <InsightCard
                  title="How we score deals: The 0-100 point proprietary system"
                  desc="Understanding the weights behind our risk assessment and potential return calculations for private equity."
                  category="Methodology"
                  time="5 min read"
                  icon="verified_user"
                  img="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=600"
                />
                <InsightCard
                  title="The 2024 Due Diligence Checklist for UAE Markets"
                  desc="A comprehensive list of legal and financial checkpoints before deploying capital in the region."
                  category="Guide"
                  time="12 min read"
                  icon="checklist"
                  img="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=600"
                />
                <InsightCard
                  title="Regulatory Sandbox Updates: Abu Dhabi Global Market"
                  desc="Key takeaways from the latest ADGM policy shift affecting fintech startups and crypto assets."
                  category="Regulation"
                  time="8 min read"
                  icon="gavel"
                  img="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=600"
                />
              </div>
            </section>

            {/* Footer area */}
            <div className="border-t border-slate-200 dark:border-slate-800 pt-6 pb-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500 dark:text-slate-400">
              <p>&copy; 2024 Invest UAE Intelligence. All rights reserved.</p>
              <div className="flex gap-4 mt-2 md:mt-0">
                <a href="#" className="hover:text-primary">Privacy Policy</a>
                <a href="#" className="hover:text-primary">Terms of Service</a>
                <a href="#" className="hover:text-primary">Contact Support</a>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

interface StatCardProps {
  title: string;
  value: string;
  trend?: string;
  subtitle?: string;
  badge?: string;
  icon: string;
}

function StatCard({ title, value, trend, subtitle, badge, icon }: StatCardProps) {
  return (
    <div className="flex items-center justify-between p-5 rounded-xl bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800">
      <div className="flex flex-col gap-1">
        <span className="text-slate-500 dark:text-slate-400 text-sm font-medium">{title}</span>
        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-bold text-slate-900 dark:text-white">{value}</span>
          {trend && (
            <span className="text-xs font-medium text-emerald-500 bg-emerald-500/10 px-1.5 py-0.5 rounded flex items-center">
              <span className="material-symbols-outlined text-[14px] mr-0.5">trending_up</span> {trend}
            </span>
          )}
          {subtitle && <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{subtitle}</span>}
          {badge && <span className="text-xs font-medium text-emerald-500 bg-emerald-500/10 px-1.5 py-0.5 rounded">{badge}</span>}
        </div>
      </div>
      <div className="p-3 rounded-full bg-primary/10 text-primary">
        <span className="material-symbols-outlined">{icon}</span>
      </div>
    </div>
  )
}

interface ChartCardProps {
  title: string;
  value: string;
  badge: string;
  badgeColor?: string;
  type: 'line' | 'bar' | 'area';
}

function ChartCard({ title, value, badge, badgeColor, type }: ChartCardProps) {
  return (
    <div className="rounded-xl bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 p-6 flex flex-col gap-6">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</p>
          <h4 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{value}</h4>
        </div>
        <span className={`text-xs font-medium ${badgeColor || 'text-emerald-500 bg-emerald-500/10'} px-2 py-1 rounded`}>{badge}</span>
      </div>
      <div className="h-32 w-full flex items-end justify-center relative pt-4">
        {type === 'line' && (
          <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 50">
            <defs>
              <linearGradient id="gradient-sme" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#135bec" stopOpacity="0.3"></stop>
                <stop offset="100%" stopColor="#135bec" stopOpacity="0"></stop>
              </linearGradient>
            </defs>
            <path className="dark:stroke-slate-700 opacity-30" d="M0,45 Q10,40 20,35 T40,30 T60,25 T80,15 T100,5" fill="none" stroke="#282e39" strokeWidth="1"></path>
            <path d="M0,45 Q10,42 20,38 T40,32 T60,20 T80,18 T100,10" fill="url(#gradient-sme)" stroke="#135bec" strokeLinecap="round" strokeWidth="2"></path>
            <circle className="fill-white stroke-primary stroke-2" cx="80" cy="18" r="2.5"></circle>
          </svg>
        )}
        {type === 'bar' && (
          <div className="flex items-end justify-between w-full gap-2 px-2 h-full">
             {/* Mock bars */}
             <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-t-sm h-[85%] relative group"><div className="absolute bottom-0 w-full bg-primary h-full opacity-80 group-hover:opacity-100 transition-opacity"></div></div>
             <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-t-sm h-[45%] relative group"><div className="absolute bottom-0 w-full bg-indigo-500 h-full opacity-80 group-hover:opacity-100 transition-opacity"></div></div>
             <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-t-sm h-[60%] relative group"><div className="absolute bottom-0 w-full bg-indigo-400 h-full opacity-80 group-hover:opacity-100 transition-opacity"></div></div>
             <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-t-sm h-[30%] relative group"><div className="absolute bottom-0 w-full bg-indigo-300 h-full opacity-80 group-hover:opacity-100 transition-opacity"></div></div>
          </div>
        )}
        {type === 'area' && (
          <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 50">
            <path className="opacity-20" d="M0,50 L0,30 C20,35 40,20 60,25 C80,30 100,10 100,10 L100,50 Z" fill="#135bec"></path>
            <path d="M0,30 C20,35 40,20 60,25 C80,30 100,10 100,10" fill="none" stroke="#135bec" strokeWidth="2"></path>
          </svg>
        )}
      </div>
      <div className="flex justify-between text-xs font-mono text-slate-400 dark:text-slate-500">
        <span>T1</span><span>T2</span><span>T3</span><span>T4</span>
      </div>
    </div>
  )
}

interface InsightCardProps {
  title: string;
  desc: string;
  category: string;
  time: string;
  icon: string;
  img: string;
}

function InsightCard({ title, desc, category, time, icon, img }: InsightCardProps) {
  return (
    <div className="group cursor-pointer rounded-xl bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 overflow-hidden hover:border-primary/50 transition-colors">
      <div className="h-40 w-full overflow-hidden bg-slate-800">
        <div className="h-full w-full bg-cover bg-center group-hover:scale-105 transition-transform duration-500" style={{ backgroundImage: `url('${img}')` }}></div>
      </div>
      <div className="p-5 flex flex-col gap-3">
        <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
          <span className="material-symbols-outlined text-[16px] text-primary">{icon}</span>
          <span>{category}</span>
          <span className="size-1 bg-slate-500 rounded-full"></span>
          <span>{time}</span>
        </div>
        <h4 className="text-base font-bold text-slate-900 dark:text-white leading-snug group-hover:text-primary transition-colors">{title}</h4>
        <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2">{desc}</p>
      </div>
    </div>
  )
}
