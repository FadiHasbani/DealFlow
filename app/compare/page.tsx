import { AppHeader } from "@/components/AppHeader";

export default function CompareDealsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark">
      <AppHeader />
      <main className="flex-1 px-4 py-8 lg:px-40 lg:py-10">
        <div className="max-w-[1280px] mx-auto flex flex-col gap-8">
          {/* Page Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-sm font-medium">
                <a href="#" className="hover:text-primary transition-colors flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px]">arrow_back</span>
                  Back to Discovery
                </a>
              </div>
              <h1 className="text-3xl md:text-4xl font-black leading-tight tracking-[-0.033em] text-slate-900 dark:text-white">Compare Opportunities</h1>
              <p className="text-slate-600 dark:text-[#9da6b9] text-base font-normal leading-normal max-w-2xl">
                Deep dive analysis comparing structure, risk, and projected returns across your selected shortlist.
              </p>
            </div>
            <div className="flex gap-3">
              <button className="flex items-center gap-2 h-10 px-4 rounded-lg border border-slate-300 dark:border-[#3b4354] text-slate-700 dark:text-white hover:bg-slate-100 dark:hover:bg-[#282e39] transition-colors text-sm font-bold tracking-[0.015em]">
                <span className="material-symbols-outlined text-[18px]">picture_as_pdf</span>
                <span>Export PDF</span>
              </button>
              <button className="flex items-center gap-2 h-10 px-4 rounded-lg border border-slate-300 dark:border-[#3b4354] text-slate-700 dark:text-white hover:bg-slate-100 dark:hover:bg-[#282e39] transition-colors text-sm font-bold tracking-[0.015em]">
                <span className="material-symbols-outlined text-[18px]">share</span>
                <span>Share</span>
              </button>
            </div>
          </div>

          {/* Comparison Table Container */}
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-[#3b4354] bg-white dark:bg-[#111318] shadow-sm">
            <div className="min-w-[1000px] grid grid-cols-[250px_1fr_1fr_1fr]">
              {/* Header Row: Metrics Label */}
              <div className="sticky top-0 z-10 p-6 border-b border-r border-slate-200 dark:border-[#3b4354] bg-slate-50 dark:bg-[#1c1f27] flex flex-col justify-end">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">Select Criteria</span>
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">Metrics</h3>
                  <button className="text-primary text-xs font-medium hover:underline">Highlight diffs</button>
                </div>
              </div>

              {/* Columns Headers */}
              {['Falcon Tech Fund II', 'Dubai RE Yield', 'Gulf Logistics Pre-IPO'].map((deal, i) => (
                <DealHeaderCell key={i} title={deal} index={i} />
              ))}

              {/* Rows */}
              <RowLabel label="Min. Ticket Size" />
              <RowValue value="AED 500,000" />
              <RowValue value="AED 1,000,000" bold />
              <RowValue value="AED 250,000" />

              <RowLabel label="Target IRR (Net)" />
              <RowValue value="22% - 25%" color="text-green-600 dark:text-green-400" bold />
              <RowValue value="8% - 10%" color="text-green-600 dark:text-green-400" bold />
              <RowValue value="35% +" color="text-green-600 dark:text-green-400" bold />

              <RowLabel label="Investment Horizon" />
              <RowValue value="5 Years (2 yr lock-up)" color="text-slate-600 dark:text-slate-400" />
              <RowValue value="3 Years" color="text-slate-600 dark:text-slate-400" />
              <RowValue value="18 - 24 Months" color="text-slate-600 dark:text-slate-400" />

              <RowLabel label="Legal Structure" />
              <RowValue value="ADGM SPV" />
              <RowValue value="Direct Ownership (Title Deed)" />
              <RowValue value="DIFC SPV" />

              <RowLabel label="Risk Profile" />
              <RiskValue label="Medium - Growth" color="bg-amber-500" />
              <RiskValue label="Low - Yield" color="bg-green-500" />
              <RiskValue label="High - Speculative" color="bg-red-500" />

              <RowLabel label="Key Risks" alignStart />
              <ListValue items={['Market adoption rate slower than projected', 'Regulatory changes in fintech sector']} />
              <ListValue items={['Tenant vacancy periods', 'Interest rate fluctuations affecting cap rates']} />
              <ListValue items={['IPO market timing delay', 'Fuel cost volatility impact on margins']} />

              {/* Action Buttons Row */}
              <div className="p-6 border-r border-slate-200 dark:border-[#3b4354] bg-slate-50 dark:bg-[#1c1f27] flex items-center justify-center border-t border-slate-200 dark:border-[#3b4354]">
                <span className="text-xs text-slate-400 dark:text-slate-500 uppercase tracking-widest font-bold">Next Steps</span>
              </div>
              <ActionCell />
              <ActionCell />
              <ActionCell />
            </div>
          </div>

          {/* Footer Note */}
          <div className="flex items-center justify-center py-6 text-center">
            <p className="text-slate-500 dark:text-slate-400 text-sm max-w-2xl">
              * Projections are based on sponsor-provided materials. DealFlow UAE independently verifies legal structure and sponsor background but does not guarantee returns. Capital at risk.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

// Subcomponents for cleaner code
function DealHeaderCell({ title, index }: { title: string, index: number }) {
  // Logic to vary data based on index/title
  const data = [
    { type: 'Venture Capital', score: 9.2, scoreColor: 'bg-primary', typeColor: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAY3iYHsKrRK8CQigcBw-FTAi2oEJRr0JqNGJ6s9D6hhBZWPrD1Hb_Jjvw-ABFfAW9AhTkt_aKrRfp5M5lypfCzLI_3O3IAR2YdfYCDCJ0VTVXW2OxZrgPGO-auwkrUBDjFykqIGQMZj3MuRoxEJ5-o0InskaFj4FsJaraD-2zyUTYG_paV8b3IRVkhtcEOcKzrWCadiAXhAoHjoLOgAyOb_JTmxCIzV7ugNxLzUwV08mIY-qYnXt0t7vzTilaGv-B7UDPMPNBrMK8R' },
    { type: 'Real Estate', score: 8.5, scoreColor: 'bg-emerald-500', typeColor: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDO33ZLDlx6mFwolKmBJpYOkabej5pcQboNJouqnE7iHfThNU9sulXdWqIqCUDEZkZ0m21YMRKG0cNc-8tOowwtpS78Fm3ho_fWHnaQqD7QgkIh75mwZ07bdBfFsDWoti6PqkjekjIuRh1wmhFdI2ROWI38KiRVdqTHinGeYeDxPeU-SPtEiDnRX4N1pInfLgRRQU4Co_N17xUr10_N-Cmd4totERr-WHH-htwSs62fgTaoGtaal2-ObuVcvYwhuX2wK81N0gV_seEE' },
    { type: 'Private Equity', score: 7.8, scoreColor: 'bg-amber-500', typeColor: 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAYqNnLeDYv9JjU-sdDf0Jwt51Vj3l6s5zSyq9IqOvHKXvlv0z6vLVHmo-K8mUDy6767mj_4dAkV9hgCIeKC8uf4XyMMZw0PPM0rU_7VPzBwswLmAys0mwilpvuggAmaKZgW3H_BNSR9yqHMGaaRHAxgLlXVJ9CCW-A2rlJhxgVOgD0DG4lYciQa9jBsckRoV5i6gTBWAfQnb6LzVTrOl91El5h3JysWGxpFz9gfLHnAV7KymyygxMtziomgtKQXrq6I_mk9AW8ddbQ' }
  ];
  const item = data[index];

  return (
    <div className="p-6 border-b border-r border-slate-200 dark:border-[#3b4354] bg-white dark:bg-[#111318] flex flex-col gap-4 relative group">
      <div className="absolute top-4 right-4 cursor-pointer text-slate-400 hover:text-red-500 transition-colors">
        <span className="material-symbols-outlined text-[20px]">close</span>
      </div>
      <div className="size-12 rounded-lg bg-slate-100 dark:bg-[#282e39] flex items-center justify-center overflow-hidden">
        <img src={item.img} alt={title} className="size-full object-cover" />
      </div>
      <div>
        <div className="flex items-center gap-2 mb-1">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-tight">{title}</h3>
          <span className="material-symbols-outlined text-primary text-[18px]" title="Verified Deal">verified</span>
        </div>
        <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${item.typeColor}`}>
          {item.type}
        </span>
      </div>
      <div className="mt-auto pt-2">
        <div className="flex items-end gap-2">
          <span className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">{item.score}</span>
          <span className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">/ 10 Score</span>
        </div>
        <div className="w-full bg-slate-200 dark:bg-[#282e39] h-1.5 rounded-full mt-2 overflow-hidden">
          <div className={`${item.scoreColor} h-full rounded-full`} style={{ width: `${item.score * 10}%` }}></div>
        </div>
      </div>
    </div>
  )
}

function RowLabel({ label, alignStart }: { label: string, alignStart?: boolean }) {
  return (
    <div className={`p-4 border-b border-r border-slate-200 dark:border-[#3b4354] bg-slate-50 dark:bg-[#1c1f27] flex ${alignStart ? 'items-start pt-6' : 'items-center'} text-sm font-semibold text-slate-700 dark:text-slate-300`}>
      {label}
    </div>
  )
}

function RowValue({ value, bold, color }: { value: string, bold?: boolean, color?: string }) {
  return (
    <div className={`p-4 border-b border-r border-slate-200 dark:border-[#3b4354] bg-white dark:bg-[#111318] flex items-center text-sm ${color || 'text-slate-900 dark:text-slate-200'} ${bold ? 'font-bold' : ''}`}>
      {value}
    </div>
  )
}

function RiskValue({ label, color }: { label: string, color: string }) {
  return (
    <div className="p-4 border-b border-r border-slate-200 dark:border-[#3b4354] bg-white dark:bg-[#111318] flex items-center">
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-700 dark:bg-[#282e39] dark:text-slate-300 border border-slate-200 dark:border-slate-700">
        <span className={`size-2 rounded-full ${color}`}></span>
        {label}
      </span>
    </div>
  )
}

function ListValue({ items }: { items: string[] }) {
  return (
    <div className="p-4 border-b border-r border-slate-200 dark:border-[#3b4354] bg-white dark:bg-[#111318] flex items-start pt-6 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
      <ul className="list-disc pl-4 space-y-1">
        {items.map((item, i) => <li key={i}>{item}</li>)}
      </ul>
    </div>
  )
}

function ActionCell() {
  return (
    <div className="p-6 border-r border-slate-200 dark:border-[#3b4354] bg-white dark:bg-[#111318] flex items-center justify-center border-t border-slate-200 dark:border-[#3b4354]">
      <button className="w-full flex items-center justify-center h-11 px-6 rounded-lg bg-primary hover:bg-blue-600 text-white font-bold transition-all shadow-md hover:shadow-lg">
        Request Intro
      </button>
    </div>
  )
}
