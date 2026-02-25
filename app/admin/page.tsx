import Link from 'next/link';

export default function AdminPage() {
  return (
    <div className="flex h-screen w-full overflow-hidden bg-background-light dark:bg-[#0b0e14]">
      {/* Left Sidebar Navigation */}
      <div className="flex w-64 flex-col border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111318] shrink-0">
        <div className="flex h-full flex-col justify-between p-4">
          <div className="flex flex-col gap-4">
            {/* User Profile / Brand */}
            <div className="flex gap-3 items-center mb-4">
              <div className="bg-center bg-no-repeat bg-cover rounded-full size-10 shrink-0" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCSfWZ9ruteeNipukiphW8u3N5FRrxJSM7u7VByH7ZayMAmcf5VAdVx8HjpPXZm4I7xiZ02uFMOAPTt828LHBhuO3c5aCAgJT22bkeH03j7Y-1IZyIWGaARmjh0hsaxqCUN2mnQ0GgX9gYoaq6aqtHomXyohcept8d0uklo1uihCEPg3DyW2e2GIeCXzyvs0F0zdIYPxjbDoz36dfeF_z6QfQyzRVnBxsm0aTytLD1oxlkidJMBs6q9HoA4_qm1Zmb3BIDGgackk6bS")' }}></div>
              <div className="flex flex-col overflow-hidden">
                <h1 className="text-slate-900 dark:text-white text-base font-semibold leading-normal truncate">Curator Admin</h1>
                <p className="text-slate-500 dark:text-[#9da6b9] text-xs font-normal leading-normal truncate">Deal Intelligence UAE</p>
              </div>
            </div>
            {/* Navigation Items */}
            <div className="flex flex-col gap-1">
              <Link href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors group">
                <span className="material-symbols-outlined text-xl group-hover:text-primary transition-colors">dashboard</span>
                <span className="text-sm font-medium">Dashboard</span>
              </Link>
              <Link href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg bg-primary/10 text-primary dark:text-primary">
                <span className="material-symbols-outlined text-xl">work</span>
                <span className="text-sm font-medium">Deals</span>
              </Link>
              <Link href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors group">
                <span className="material-symbols-outlined text-xl group-hover:text-primary transition-colors">group</span>
                <span className="text-sm font-medium">Curators</span>
              </Link>
              <Link href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors group">
                <span className="material-symbols-outlined text-xl group-hover:text-primary transition-colors">bar_chart</span>
                <span className="text-sm font-medium">Analytics</span>
              </Link>
              <div className="h-px bg-slate-200 dark:bg-slate-800 my-2"></div>
              <Link href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors group">
                <span className="material-symbols-outlined text-xl group-hover:text-primary transition-colors">folder_shared</span>
                <span className="text-sm font-medium">Documents</span>
              </Link>
            </div>
          </div>
          {/* Bottom Actions */}
          <div className="flex flex-col gap-2">
            <Link href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors group">
              <span className="material-symbols-outlined text-xl group-hover:text-primary transition-colors">settings</span>
              <span className="text-sm font-medium">Settings</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden bg-background-light dark:bg-[#0b0e14]">
        {/* Header */}
        <header className="h-16 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111318] flex items-center justify-between px-6 shrink-0">
          <div className="flex flex-col">
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-[#9da6b9]">
              <a href="#" className="hover:text-primary">Deals</a>
              <span className="material-symbols-outlined text-[10px]">chevron_right</span>
              <span className="text-slate-900 dark:text-white font-medium">Edit: Project Falcon</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="px-2 py-1 rounded text-xs font-semibold bg-yellow-500/10 text-yellow-500 border border-yellow-500/20">Draft Mode</span>
            <button className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
              Preview
            </button>
            <button className="px-4 py-2 rounded-lg bg-primary hover:bg-blue-600 text-white text-sm font-medium shadow-lg shadow-blue-900/20 transition-all flex items-center gap-2">
              <span className="material-symbols-outlined text-lg">save</span>
              Save Changes
            </button>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8">
          <div className="max-w-5xl mx-auto flex flex-col gap-6 pb-20">
            {/* Title Section */}
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white tracking-tight mb-2">Deal Information</h1>
                <p className="text-slate-500 dark:text-[#9da6b9] text-sm max-w-2xl">Manage deal details, scoring weights, and verification status for this investment opportunity.</p>
              </div>
            </div>

            {/* Main Form Grid */}
            <div className="grid grid-cols-12 gap-6">
              {/* Left Column: Form Data */}
              <div className="col-span-12 lg:col-span-8 flex flex-col gap-6">
                {/* Core Info Card */}
                <div className="bg-white dark:bg-[#1c1f27] border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary">info</span>
                    Core Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <label className="flex flex-col gap-1.5">
                      <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Deal Name</span>
                      <input className="w-full rounded-lg border border-slate-200 dark:border-[#3b4354] bg-slate-50 dark:bg-[#111318] text-slate-900 dark:text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary h-10 px-3 text-sm placeholder:text-slate-400" placeholder="e.g. Project Oasis" type="text" defaultValue="Project Falcon"/>
                    </label>
                    <label className="flex flex-col gap-1.5">
                      <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Sector / Category</span>
                      <div className="relative">
                        <select className="w-full rounded-lg border border-slate-200 dark:border-[#3b4354] bg-slate-50 dark:bg-[#111318] text-slate-900 dark:text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary h-10 px-3 text-sm appearance-none pr-8">
                          <option>Fintech</option>
                          <option>Real Estate</option>
                          <option>Healthtech</option>
                          <option>Logistics</option>
                        </select>
                        <span className="material-symbols-outlined absolute right-3 top-2.5 text-slate-400 pointer-events-none text-lg">expand_more</span>
                      </div>
                    </label>
                  </div>
                  <div className="mb-4">
                    <label className="flex flex-col gap-1.5">
                      <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Investment Thesis</span>
                      <textarea className="w-full rounded-lg border border-slate-200 dark:border-[#3b4354] bg-slate-50 dark:bg-[#111318] text-slate-900 dark:text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary p-3 text-sm placeholder:text-slate-400 leading-relaxed" rows={4} defaultValue="Project Falcon represents a unique opportunity to capitalize on the growing demand for automated logistics in the GCC region. The company has secured exclusive contracts with 3 major ports."></textarea>
                    </label>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <label className="flex flex-col gap-1.5">
                      <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Ticket Size (Min)</span>
                      <div className="relative">
                        <span className="absolute left-3 top-2.5 text-slate-400 text-sm">$</span>
                        <input className="w-full rounded-lg border border-slate-200 dark:border-[#3b4354] bg-slate-50 dark:bg-[#111318] text-slate-900 dark:text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary h-10 pl-7 pr-3 text-sm" type="text" defaultValue="50,000"/>
                      </div>
                    </label>
                    <label className="flex flex-col gap-1.5">
                      <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Target Raise</span>
                      <div className="relative">
                        <span className="absolute left-3 top-2.5 text-slate-400 text-sm">$</span>
                        <input className="w-full rounded-lg border border-slate-200 dark:border-[#3b4354] bg-slate-50 dark:bg-[#111318] text-slate-900 dark:text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary h-10 pl-7 pr-3 text-sm" type="text" defaultValue="2,000,000"/>
                      </div>
                    </label>
                    <label className="flex flex-col gap-1.5">
                      <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Valuation Cap</span>
                      <div className="relative">
                        <span className="absolute left-3 top-2.5 text-slate-400 text-sm">$</span>
                        <input className="w-full rounded-lg border border-slate-200 dark:border-[#3b4354] bg-slate-50 dark:bg-[#111318] text-slate-900 dark:text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary h-10 pl-7 pr-3 text-sm" type="text" defaultValue="12,000,000"/>
                      </div>
                    </label>
                  </div>
                </div>

                {/* Scoring Matrix Card */}
                <div className="bg-white dark:bg-[#1c1f27] border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary">tune</span>
                      Scoring Weights
                    </h3>
                    <span className="text-xs font-medium px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">Total: 100%</span>
                  </div>
                  <div className="space-y-6">
                    <ScoreSlider label="Team Experience" value={30} />
                    <ScoreSlider label="Market Size & Potential" value={25} />
                    <ScoreSlider label="Product / Traction" value={25} />
                    <ScoreSlider label="Competitive Advantage" value={20} />
                  </div>
                </div>
              </div>

              {/* Right Column: Verification Sidebar */}
              <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
                {/* Deal Status Card */}
                <div className="bg-white dark:bg-[#1c1f27] border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm">
                  <h4 className="text-sm font-semibold text-slate-500 dark:text-[#9da6b9] uppercase tracking-wider mb-4">Deal Health</h4>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="relative size-16 shrink-0">
                      <svg className="size-full -rotate-90" viewBox="0 0 36 36">
                        <path className="text-slate-100 dark:text-[#111318]" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="4"></path>
                        <path className="text-emerald-500" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeDasharray="75, 100" strokeWidth="4"></path>
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center flex-col">
                        <span className="text-sm font-bold text-slate-900 dark:text-white">75%</span>
                      </div>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-sm font-medium text-slate-900 dark:text-white">Ready for Review</span>
                      <span className="text-xs text-slate-500 dark:text-slate-400">Complete remaining 2 checks to publish.</span>
                    </div>
                  </div>
                  <button className="w-full py-2 px-3 rounded-lg bg-slate-100 dark:bg-[#282e39] hover:bg-slate-200 dark:hover:bg-[#3b4354] text-slate-700 dark:text-white text-xs font-medium transition-colors">
                    View Activity Log
                  </button>
                </div>

                {/* Verification Checklist */}
                <div className="bg-white dark:bg-[#1c1f27] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm flex-1">
                  <div className="p-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-[#111318]/50 flex justify-between items-center">
                    <h3 className="text-base font-semibold text-slate-900 dark:text-white">Verification List</h3>
                    <span className="bg-primary/20 text-primary text-xs font-bold px-2 py-0.5 rounded-full">3/5</span>
                  </div>
                  <div className="flex flex-col divide-y divide-slate-100 dark:divide-slate-800/50">
                    <ChecklistItem title="Commercial Registration" subtitle="Verified by Ahmed K. on Oct 22" status="done" />
                    <ChecklistItem title="Founder KYC" subtitle="Passport & ID Verified" status="done" />
                    <ChecklistItem title="3-Year Financials" status="pending" active />
                    <ChecklistItem title="Shareholder Agreement" subtitle="Waiting for legal review" status="pending" />
                    <ChecklistItem title="Cap Table Verification" subtitle="Pending founder input" status="pending" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

interface ScoreSliderProps {
  label: string;
  value: number;
}

function ScoreSlider({ label, value }: ScoreSliderProps) {
  return (
    <div className="grid grid-cols-[1fr_auto] gap-4 items-end">
      <div className="flex flex-col gap-2 w-full">
        <div className="flex justify-between text-sm">
          <span className="font-medium text-slate-700 dark:text-slate-300">{label}</span>
          <span className="text-primary font-bold">{value}%</span>
        </div>
        <div className="h-2 w-full bg-slate-100 dark:bg-[#111318] rounded-full overflow-hidden">
          <div className="h-full bg-primary rounded-full" style={{ width: `${value}%` }}></div>
        </div>
      </div>
    </div>
  )
}

interface ChecklistItemProps {
  title: string;
  subtitle?: string;
  status: 'done' | 'pending';
  active?: boolean;
}

function ChecklistItem({ title, subtitle, status, active }: ChecklistItemProps) {
  const isDone = status === 'done';
  const isActive = active;

  return (
    <div className={`p-4 flex gap-3 group hover:bg-slate-50 dark:hover:bg-[#252a35] transition-colors cursor-pointer ${isActive ? 'bg-blue-50/30 dark:bg-blue-900/10 border-l-2 border-primary' : ''}`}>
      <div className={`mt-0.5 ${isDone ? 'text-emerald-500' : (isActive ? 'text-primary' : 'text-slate-400 dark:text-slate-600')}`}>
        <span className="material-symbols-outlined text-xl">{isDone ? 'check_circle' : 'radio_button_unchecked'}</span>
      </div>
      <div className="flex flex-col flex-1">
        <span className={`text-sm font-medium text-slate-900 dark:text-white ${isDone ? 'line-through decoration-slate-400 dark:decoration-slate-600' : ''}`}>{title}</span>
        {subtitle && <span className={`text-xs ${isDone ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-500 dark:text-slate-400'}`}>{subtitle}</span>}
        {isActive && (
          <div className="flex gap-2 mt-2">
            <button className="px-2 py-1 rounded bg-primary text-white text-[10px] font-bold">Upload</button>
            <button className="px-2 py-1 rounded bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-[10px] font-bold">Request</button>
          </div>
        )}
      </div>
      <div className="flex items-start">
        <button className="text-slate-400 hover:text-primary"><span className="material-symbols-outlined text-lg">visibility</span></button>
      </div>
    </div>
  )
}
