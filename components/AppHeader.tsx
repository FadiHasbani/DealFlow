import Link from 'next/link';

export function AppHeader() {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-solid border-slate-200 dark:border-[#282e39] bg-white dark:bg-[#111318] px-6 py-3">
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-4 text-slate-900 dark:text-white">
          <div className="size-8 text-primary">
            <span className="material-symbols-outlined !text-[32px]">dataset</span>
          </div>
          <h2 className="text-lg font-bold leading-tight tracking-[-0.015em]">InvestUAE</h2>
        </div>
        {/* Global Search */}
        <label className="hidden md:flex flex-col min-w-40 !h-10 w-96 relative group">
          <div className="flex w-full flex-1 items-stretch rounded-lg h-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#1c2333] focus-within:ring-2 focus-within:ring-primary/50 transition-all overflow-hidden">
            <div className="text-slate-400 dark:text-[#9da6b9] flex items-center justify-center pl-4 pr-2">
              <span className="material-symbols-outlined text-[20px]">search</span>
            </div>
            <input className="w-full bg-transparent border-none focus:ring-0 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 h-full py-2 outline-none" placeholder="Search opportunities, sectors, or regions..." />
          </div>
        </label>
      </div>
      <div className="flex flex-1 justify-end gap-6 items-center">
        {/* Navigation Links */}
        <nav className="hidden lg:flex items-center gap-8 mr-4">
          <Link href="/deals" className="text-primary text-sm font-semibold leading-normal border-b-2 border-primary pb-0.5">Deals</Link>
          <Link href="/portfolio" className="text-slate-500 dark:text-[#9da6b9] hover:text-primary dark:hover:text-white transition-colors text-sm font-medium leading-normal">Portfolio</Link>
          <Link href="/insights" className="text-slate-500 dark:text-[#9da6b9] hover:text-primary dark:hover:text-white transition-colors text-sm font-medium leading-normal">Intelligence</Link>
          <Link href="/settings" className="text-slate-500 dark:text-[#9da6b9] hover:text-primary dark:hover:text-white transition-colors text-sm font-medium leading-normal">Settings</Link>
        </nav>
        <div className="flex gap-3 items-center">
          <button className="relative flex cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 w-10 bg-slate-100 dark:bg-[#1c2333] hover:bg-slate-200 dark:hover:bg-[#282e39] transition-colors text-slate-600 dark:text-white">
            <span className="material-symbols-outlined text-[20px]">notifications</span>
            <span className="absolute top-2.5 right-2.5 h-2 w-2 rounded-full bg-red-500"></span>
          </button>
          <button className="flex gap-3 cursor-pointer items-center justify-start overflow-hidden rounded-lg h-10 bg-slate-100 dark:bg-[#1c2333] hover:bg-slate-200 dark:hover:bg-[#282e39] transition-colors text-slate-900 dark:text-white pl-2 pr-4">
            <div className="bg-center bg-no-repeat bg-cover rounded-full size-6 bg-slate-500" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBn77lmbNCjqFAnBkFH6Rn-QgXs8XFesSm3QnvG-1MIXujpL1YCnGwbH6q5JIkjLF7j11IwtOBTgKDvLxaa5KfDUec79S0fWlWicITflE0PmPdbbgmLypoFa2dcyGghlU3rKJnXG-uCwNbqlS0FEIXskSUq3KvYmrvO7TEdGXcPrD3-lEaWGthjq7tWpknfkY-MWP35g10WDDHatagMCF6bDKACRMhBPp1Y90b_TkdINN4e1eWNmTTUVSfJ-Lnlgri6B2d3g0XB-N4N")' }}></div>
            <span className="text-sm font-medium hidden xl:block">Ahmed Al-Maktoum</span>
          </button>
        </div>
      </div>
    </header>
  );
}
