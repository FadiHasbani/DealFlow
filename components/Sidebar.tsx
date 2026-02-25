export function Sidebar() {
  return (
    <aside className="hidden lg:flex w-72 flex-col gap-6 border-r border-[#282e39] bg-[#111318] p-6 overflow-y-auto h-[calc(100vh-64px)] shrink-0">
      <div className="flex items-center justify-between">
        <h3 className="text-white text-base font-bold">Filters</h3>
        <button className="text-primary text-xs font-medium hover:underline">Reset</button>
      </div>
      {/* Categories */}
      <div className="flex flex-col gap-3">
        <p className="text-[#9da6b9] text-xs font-bold uppercase tracking-wider">Category</p>
        <div className="flex flex-col gap-2">
          {['Real Estate', 'Technology', 'Energy', 'Healthcare'].map((cat) => (
            <label key={cat} className="flex items-center gap-3 cursor-pointer group">
              <input type="checkbox" className="form-checkbox rounded border-[#3b4354] bg-[#1c2333] text-primary focus:ring-0 focus:ring-offset-0 size-4" defaultChecked={cat === 'Real Estate'} />
              <span className="text-slate-300 text-sm group-hover:text-white">{cat}</span>
            </label>
          ))}
        </div>
      </div>
      <div className="h-px bg-[#282e39] w-full"></div>
      {/* Geography */}
      <div className="flex flex-col gap-3">
        <p className="text-[#9da6b9] text-xs font-bold uppercase tracking-wider">Geography</p>
        <div className="relative">
          <select className="form-select w-full rounded-lg border-[#3b4354] bg-[#1c2333] text-sm text-slate-300 focus:border-primary focus:ring-0 py-2.5 pl-3 pr-10">
            <option>All Emirates</option>
            <option>Dubai</option>
            <option>Abu Dhabi</option>
            <option>Sharjah</option>
            <option>Ras Al Khaimah</option>
          </select>
        </div>
      </div>
      <div className="h-px bg-[#282e39] w-full"></div>
      {/* Ticket Size */}
      <div className="flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <p className="text-[#9da6b9] text-xs font-bold uppercase tracking-wider">Ticket Size</p>
          <span className="text-primary text-xs font-medium">$100k - $5M</span>
        </div>
        <div className="px-1">
          <input type="range" min="0" max="100" defaultValue="40" className="w-full h-1 bg-[#282e39] rounded-lg appearance-none cursor-pointer accent-primary" />
        </div>
      </div>
      <div className="h-px bg-[#282e39] w-full"></div>
      {/* Deal Score */}
      <div className="flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <p className="text-[#9da6b9] text-xs font-bold uppercase tracking-wider">Deal Score</p>
          <span className="text-primary text-xs font-medium">80+</span>
        </div>
        <div className="px-1">
          <input type="range" min="0" max="100" defaultValue="80" className="w-full h-1 bg-[#282e39] rounded-lg appearance-none cursor-pointer accent-primary" />
        </div>
      </div>
      <div className="h-px bg-[#282e39] w-full"></div>
      {/* Risk Tier */}
      <div className="flex flex-col gap-3">
        <p className="text-[#9da6b9] text-xs font-bold uppercase tracking-wider">Risk Tier</p>
        <div className="flex flex-wrap gap-2">
          <button className="px-3 py-1.5 rounded-full border border-primary bg-primary/10 text-primary text-xs font-medium">Low</button>
          <button className="px-3 py-1.5 rounded-full border border-[#3b4354] bg-[#1c2333] text-slate-400 hover:text-white hover:border-slate-500 text-xs font-medium transition-colors">Medium</button>
          <button className="px-3 py-1.5 rounded-full border border-[#3b4354] bg-[#1c2333] text-slate-400 hover:text-white hover:border-slate-500 text-xs font-medium transition-colors">High</button>
        </div>
      </div>
    </aside>
  );
}
