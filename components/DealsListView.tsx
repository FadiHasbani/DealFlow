import Link from 'next/link';

interface Deal {
  id: string;
  title: string;
  location: string;
  score: number;
  irr: string;
  minTicket: string;
  duration: string;
  type: string;
  verified?: boolean;
  image: string;
}

export function DealsListView({ deals }: { deals: Deal[] }) {
  return (
    <div className="flex-1 px-8 pb-8 overflow-hidden h-full flex flex-col">
      <div className="bg-white dark:bg-[#1c2333] rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm h-full flex flex-col overflow-hidden">
        {/* Table Header */}
        <div className="flex-none grid grid-cols-[2fr_1.2fr_0.8fr_1fr_0.8fr_1fr_0.5fr] gap-4 px-6 py-3 bg-slate-50/80 dark:bg-[#111318]/80 border-b border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider items-center sticky top-0 backdrop-blur-sm z-10">
          <div className="flex items-center gap-1 cursor-pointer hover:text-slate-900 dark:hover:text-white">Deal Name <span className="material-symbols-outlined text-xs">unfold_more</span></div>
          <div className="flex items-center gap-1 cursor-pointer hover:text-slate-900 dark:hover:text-white">Category <span className="material-symbols-outlined text-xs">unfold_more</span></div>
          <div className="flex items-center gap-1 cursor-pointer hover:text-slate-900 dark:hover:text-white justify-end">Score <span className="material-symbols-outlined text-xs">unfold_more</span></div>
          <div className="flex items-center gap-1 cursor-pointer hover:text-slate-900 dark:hover:text-white justify-end">Min Ticket <span className="material-symbols-outlined text-xs">unfold_more</span></div>
          <div className="flex items-center gap-1 cursor-pointer hover:text-slate-900 dark:hover:text-white">Duration <span className="material-symbols-outlined text-xs">unfold_more</span></div>
          <div className="flex items-center gap-1 cursor-pointer hover:text-slate-900 dark:hover:text-white">Status <span className="material-symbols-outlined text-xs">unfold_more</span></div>
          <div className="text-right">Action</div>
        </div>
        {/* Table Body */}
        <div className="flex-1 overflow-y-auto scrollbar-thin">
          {deals.map((deal) => (
            <div key={deal.id} className="group grid grid-cols-[2fr_1.2fr_0.8fr_1fr_0.8fr_1fr_0.5fr] gap-4 px-6 py-4 border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50/40 dark:hover:bg-slate-800/40 transition-colors items-center">
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-900 dark:text-white text-sm">{deal.title}</span>
                  {deal.verified && <span className="px-1.5 py-0.5 rounded bg-blue-100 text-blue-700 text-[10px] font-bold uppercase tracking-wider">New</span>}
                </div>
                <span className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{deal.location}</span>
              </div>
              <div className="text-sm text-slate-500 dark:text-slate-400 flex items-center gap-2">
                <span className="size-2 rounded-full bg-yellow-400"></span>
                {deal.type}
              </div>
              <div className="text-right tabular-nums">
                <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-md font-bold text-sm border ${deal.score >= 80 ? 'bg-green-50 text-green-700 border-green-100 dark:bg-green-900/20 dark:text-green-400 dark:border-green-800' : 'bg-gray-100 text-slate-500 border-gray-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700'}`}>
                  {deal.score}
                  {deal.score >= 80 && <span className="material-symbols-outlined text-xs">trending_up</span>}
                </span>
              </div>
              <div className="text-right font-medium text-slate-900 dark:text-white text-sm tabular-nums">{deal.minTicket}</div>
              <div className="text-sm text-slate-500 dark:text-slate-400">{deal.duration}</div>
              <div>
                <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800 border border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-300 dark:border-emerald-800">
                  Open
                </span>
              </div>
              <div className="text-right flex justify-end">
                <Link href={`/deals/${deal.id}`} className="p-1.5 rounded-md text-slate-500 dark:text-slate-400 hover:text-primary dark:hover:text-white hover:bg-primary/10 transition-colors">
                  <span className="material-symbols-outlined">visibility</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
