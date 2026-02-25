export default function DealOverviewPage() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Left Column (Main) */}
      <div className="lg:col-span-2 flex flex-col gap-6">
        {/* Summary Card */}
        <div className="bg-white dark:bg-card-dark rounded-xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <span className="material-symbols-outlined text-primary">analytics</span>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Investment Summary</h3>
          </div>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
            Project Falcon provides a unified API for payment orchestration across the GCC region. By aggregating local payment gateways, they reduce integration time for enterprise merchants by 80%. They have secured exclusive partnerships with 3 major banks in UAE and KSA.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-4 border-y border-slate-100 dark:border-slate-800">
            <div>
              <p className="text-xs uppercase tracking-wider text-slate-400 dark:text-slate-500 font-semibold mb-1">Target Raise</p>
              <p className="text-xl font-bold text-slate-900 dark:text-white">$5.0M</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-slate-400 dark:text-slate-500 font-semibold mb-1">Valuation (Pre)</p>
              <p className="text-xl font-bold text-slate-900 dark:text-white">$45M</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-slate-400 dark:text-slate-500 font-semibold mb-1">Min Ticket</p>
              <p className="text-xl font-bold text-slate-900 dark:text-white">$50k</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-slate-400 dark:text-slate-500 font-semibold mb-1">Security</p>
              <p className="text-xl font-bold text-slate-900 dark:text-white">Equity (Pref)</p>
            </div>
          </div>
          <div className="flex gap-2 mt-6 flex-wrap">
            <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-md text-xs font-medium border border-slate-200 dark:border-slate-700">Fintech</span>
            <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-md text-xs font-medium border border-slate-200 dark:border-slate-700">Infrastructure</span>
            <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-md text-xs font-medium border border-slate-200 dark:border-slate-700">B2B</span>
            <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-md text-xs font-medium border border-slate-200 dark:border-slate-700">SaaS</span>
          </div>
        </div>

        {/* Use of Funds & Sponsor Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Use of Funds */}
          <div className="bg-white dark:bg-card-dark rounded-xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col">
            <div className="flex items-center gap-2 mb-6">
              <span className="material-symbols-outlined text-primary">pie_chart</span>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Use of Funds</h3>
            </div>
            <div className="flex items-center gap-6 flex-1">
              {/* Simple SVG Donut Chart */}
              <div className="relative size-32 flex-shrink-0">
                <svg className="size-full -rotate-90" viewBox="0 0 36 36">
                  {/* Background Circle */}
                  <path className="text-slate-800" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" opacity="0.1" stroke="currentColor" strokeWidth="8"></path>
                  {/* Segment 1: Product (40%) */}
                  <path className="text-primary" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeDasharray="40, 100" strokeWidth="8"></path>
                  {/* Segment 2: Marketing (30%) - offset by 40 */}
                  <path className="text-cyan-400" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeDasharray="30, 100" strokeDashoffset="-40" strokeWidth="8"></path>
                  {/* Segment 3: Operations (30%) - offset by 70 */}
                  <path className="text-indigo-500" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeDasharray="30, 100" strokeDashoffset="-70" strokeWidth="8"></path>
                </svg>
              </div>
              <div className="flex flex-col gap-3 w-full">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <span className="size-2 rounded-full bg-primary"></span>
                    <span className="text-slate-500 dark:text-slate-300">Product Dev</span>
                  </div>
                  <span className="font-bold text-slate-900 dark:text-white">40%</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <span className="size-2 rounded-full bg-cyan-400"></span>
                    <span className="text-slate-500 dark:text-slate-300">Marketing</span>
                  </div>
                  <span className="font-bold text-slate-900 dark:text-white">30%</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <span className="size-2 rounded-full bg-indigo-500"></span>
                    <span className="text-slate-500 dark:text-slate-300">Operations</span>
                  </div>
                  <span className="font-bold text-slate-900 dark:text-white">30%</span>
                </div>
              </div>
            </div>
          </div>
          {/* Sponsor Profile */}
          <div className="bg-white dark:bg-card-dark rounded-xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">verified_user</span>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Lead Sponsor</h3>
              </div>
              <a href="#" className="text-xs text-primary hover:underline">View Profile</a>
            </div>
            <div className="flex items-start gap-4 mb-4">
              <div className="size-12 rounded-lg bg-white p-1 flex items-center justify-center">
                <div className="size-full bg-gradient-to-br from-slate-900 to-slate-700 rounded flex items-center justify-center text-white font-bold text-xs">EVP</div>
              </div>
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">Emirates Venture Partners</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">Dubai, UAE • Series A Focus</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 mt-auto bg-background-light dark:bg-background-dark p-3 rounded-lg">
              <div className="text-center">
                <p className="text-[10px] uppercase text-slate-500 font-bold">Vintage</p>
                <p className="text-sm font-bold text-slate-900 dark:text-white">2018</p>
              </div>
              <div className="text-center border-l border-slate-200 dark:border-slate-700">
                <p className="text-[10px] uppercase text-slate-500 font-bold">Exits</p>
                <p className="text-sm font-bold text-slate-900 dark:text-white">12</p>
              </div>
              <div className="text-center border-l border-slate-200 dark:border-slate-700">
                <p className="text-[10px] uppercase text-slate-500 font-bold">AUM</p>
                <p className="text-sm font-bold text-slate-900 dark:text-white">$450M</p>
              </div>
            </div>
          </div>
        </div>

        {/* Gallery */}
        <div className="bg-white dark:bg-card-dark rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm">
          <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">imagesmode</span>
              Product Gallery
            </h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-1 p-1 bg-background-light dark:bg-background-dark">
            {['https://lh3.googleusercontent.com/aida-public/AB6AXuDZaqYJWnJ_jYhRGiKiCVtEXo9Jgc5lpnhEaVxfRTxf_R5006GTzoXJUeDsSCChEonfpi4TNYkAeqDESE43Mvk1AGu4e-Pb4f5jPkPm1Pln4RPYqcD9VGmnPRFyaw37B29XnYfZrYM9t8vqPLb4aATCL8_n9_az-xh1TaHYRc8-smHXJmJUNVimcJcgoM-CpXtJ_x6ojO-BPp-YLlO9hMsXo5KqVPnmscMUJuT7h5TW3hCQj6tyeowL0EapBZW9hP2BkNGWoY_42yAF', 'https://lh3.googleusercontent.com/aida-public/AB6AXuDUw7Vtpunp0Pv-B9bKiivw-jn426F22UPmg3Vah4MB7qvLT4txPs0u1v_6LaLhFxz1zyw5XJZAPYwb3DyjQfLaQLEnp9A2__48TDplZndMEi6o8yezxHqzAyUHy2RuUTeeBHPHMtUzly54Mo_txGsrUOu-ef4_qMQ81TnppTfNMgv--fduDysAh-_1RhGd4VJKw5062XeNI45by9QcgKIwEFxkQXCE4Vtg9a2V-Pw8MpHIR7eSBFsIn1gPABffCnftocwpNlVhgrJz', 'https://lh3.googleusercontent.com/aida-public/AB6AXuDUq8ilYfEVdR72U_aXnyrp8_PdSlI0HbdoP0BmiV1fbNM5NcI9yC3DS_rHzVC3nksHbcTbH6SlSEMg2bSubdEfdILr0m1VkanGslCwZ7bFIA_4IFUrMyDQTC_qEuW-0kcnuc8dBnU0Osn8kENMq42qg-G1lqBsZkW5qIKHbOgaULeJMY9tEcM8zDjo4ufNEJu-NT8Uo81B9Ey4XE9XIICNYX7W7Zf3iUHYVhLdVGw8eeTB1b4ZNsNmAzakUtHjP9CXktcyJtWrkfHN'].map((src, i) => (
              <div key={i} className="aspect-video bg-cover bg-center rounded relative group cursor-pointer" style={{ backgroundImage: `url('${src}')` }}>
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all flex items-center justify-center">
                  <span className="material-symbols-outlined text-white opacity-0 group-hover:opacity-100 transition-opacity">zoom_in</span>
                </div>
              </div>
            ))}
            <div className="aspect-video bg-slate-800 rounded flex flex-col items-center justify-center cursor-pointer hover:bg-slate-700 transition-colors">
              <span className="material-symbols-outlined text-slate-400 text-3xl">play_circle</span>
              <span className="text-xs text-slate-400 mt-2 font-medium">Watch Pitch</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Column (Sidebar) */}
      <div className="flex flex-col gap-6">
        {/* Similar Deals */}
        <div className="bg-white dark:bg-card-dark rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
          <div className="p-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-background-dark">
            <h3 className="font-bold text-slate-900 dark:text-white text-sm uppercase tracking-wide">Similar Opportunities</h3>
          </div>
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {/* Item 1 */}
            <a href="#" className="block p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group">
              <div className="flex justify-between items-start mb-1">
                <h4 className="font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors">Logistics AI</h4>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/10 text-amber-500 border border-amber-500/20">Series A</span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mb-2">Automated supply chain optimization for regional shipping giants.</p>
              <div className="flex items-center gap-4 text-xs font-medium text-slate-600 dark:text-slate-300">
                <span>Target: $8M</span>
                <span className="text-emerald-500">Score: 88</span>
              </div>
            </a>
            {/* Item 2 */}
            <a href="#" className="block p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group">
              <div className="flex justify-between items-start mb-1">
                <h4 className="font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors">HealthTech MENA</h4>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-purple-500/10 text-purple-500 border border-purple-500/20">Seed</span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mb-2">Telemedicine platform connecting patients with specialized doctors in UAE.</p>
              <div className="flex items-center gap-4 text-xs font-medium text-slate-600 dark:text-slate-300">
                <span>Target: $2M</span>
                <span className="text-emerald-500">Score: 85</span>
              </div>
            </a>
          </div>
          <div className="p-3 bg-slate-50 dark:bg-background-dark text-center">
            <a href="#" className="text-xs font-bold text-primary hover:text-blue-400 transition-colors">View All Deals</a>
          </div>
        </div>

        {/* Your Deal Team */}
        <div className="bg-white dark:bg-card-dark rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm p-5">
          <h3 className="font-bold text-slate-900 dark:text-white text-sm mb-4">Your Investment Liaison</h3>
          <div className="flex items-center gap-3">
            <div className="bg-center bg-no-repeat bg-cover rounded-full size-10" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDKgU_taoUqmtY5rByslnv-025AyrmYYbBDa7frT0QsHvPfgIynw-2ETS3_XkTh6o_KgwfljqpW53yVOi2f2zxrRpVH40kafeT_7FchSqbczdqlFJD8u5Y2P5M7ABSb4vqrNhTQDAYaF5S1GwFP-Pbm67iTZu6GMummfv1lcqnPZORAR6wHctM1dces9XCpDysdpezUg5qVIopqRnhnazX6SVX_CSQi46o-RSSFz1TFaTilIB19PakyZN6x5Pb2g-1ufHT3qac8QFRe")' }}></div>
            <div>
              <p className="text-sm font-bold dark:text-white">Sarah Jenkins</p>
              <p className="text-xs text-slate-500">Senior Associate</p>
            </div>
          </div>
          <button className="mt-4 w-full py-2 rounded border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold transition-colors">
            Schedule Call
          </button>
        </div>

        {/* Legal Disclaimer */}
        <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 p-5 bg-transparent opacity-80">
          <div className="flex items-center gap-2 mb-2 text-slate-400 dark:text-slate-500">
            <span className="material-symbols-outlined text-lg">warning</span>
            <span className="text-xs font-bold uppercase">Disclaimer</span>
          </div>
          <p className="text-[10px] leading-relaxed text-slate-400 dark:text-slate-500">
            Private investments are illiquid and speculative and involve a high degree of risk. Past performance is not indicative of future results. There is no guarantee that the investment objectives will be achieved. This content is for informational purposes only and does not constitute financial advice.
          </p>
        </div>
      </div>
    </div>
  );
}
