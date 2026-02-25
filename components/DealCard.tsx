import Link from 'next/link';

interface DealCardProps {
  title: string;
  location: string;
  score: number;
  irr: string;
  minTicket: string;
  duration: string;
  type: string;
  verified?: boolean;
  image: string;
  id: string; // Add id for linking
}

export function DealCard({ title, location, score, irr, minTicket, duration, type, verified, image, id }: DealCardProps) {

  let scoreColor = "text-primary";
  if (score < 80) scoreColor = "text-blue-400";
  if (score < 70) scoreColor = "text-amber-500";
  if (score < 60) scoreColor = "text-slate-500";

  return (
    <div className="group relative flex flex-col bg-[#1c2333] rounded-xl border border-[#2d3648] hover:border-primary/50 transition-all hover:shadow-[0_0_20px_rgba(19,91,236,0.15)] overflow-hidden">
      {/* Card Header Image Area */}
      <div className="h-32 bg-gradient-to-r from-slate-800 to-slate-900 relative">
        <div className="absolute inset-0 bg-cover bg-center opacity-60 mix-blend-overlay" style={{ backgroundImage: `url('${image}')` }}></div>
        <div className="absolute top-3 left-3 flex gap-2">
          <span className="inline-flex items-center px-2 py-1 rounded bg-[#135bec] text-white text-[10px] font-bold uppercase tracking-wide">
            <span className="material-symbols-outlined text-[12px] mr-1">apartment</span> {type}
          </span>
        </div>
        {verified && (
          <div className="absolute top-3 right-3">
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-medium">
              <span className="material-symbols-outlined text-[14px] filled">verified</span> Verified
            </span>
          </div>
        )}
      </div>
      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-white font-bold text-lg leading-snug group-hover:text-primary transition-colors">
              <Link href={`/deals/${id}`}>
                <span className="absolute inset-0"></span>
                {title}
              </Link>
            </h3>
            <p className="text-[#9da6b9] text-xs mt-1 flex items-center gap-1">
              <span className="material-symbols-outlined text-[14px]">location_on</span> {location}
            </p>
          </div>
          {/* Deal Score */}
          <div className="relative flex items-center justify-center size-12 rounded-full border-4 border-[#282e39] bg-[#111318] z-10">
            <svg className="absolute inset-0 size-full -rotate-90" viewBox="0 0 36 36">
              <path className={scoreColor} d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeDasharray={`${score}, 100`} strokeWidth="3"></path>
            </svg>
            <span className="text-white font-bold text-sm">{score}</span>
          </div>
        </div>
        {/* Metrics Grid */}
        <div className="grid grid-cols-3 gap-2 py-4 border-y border-[#2d3648] mb-5">
          <div className="flex flex-col">
            <span className="text-[#9da6b9] text-[10px] uppercase font-bold tracking-wider">Target IRR</span>
            <span className="text-emerald-400 font-bold text-base">{irr}</span>
          </div>
          <div className="flex flex-col border-l border-[#2d3648] pl-3">
            <span className="text-[#9da6b9] text-[10px] uppercase font-bold tracking-wider">Min Ticket</span>
            <span className="text-white font-semibold text-sm">{minTicket}</span>
          </div>
          <div className="flex flex-col border-l border-[#2d3648] pl-3">
            <span className="text-[#9da6b9] text-[10px] uppercase font-bold tracking-wider">Duration</span>
            <span className="text-white font-semibold text-sm">{duration}</span>
          </div>
        </div>
        {/* Actions */}
        <div className="flex gap-3 mt-auto z-10">
          <Link href={`/deals/${id}`} className="flex-1 bg-primary hover:bg-blue-600 text-white font-medium text-sm py-2 rounded-lg transition-colors shadow-lg shadow-blue-900/20 text-center">
            Request Intro
          </Link>
          <button className="size-9 flex items-center justify-center rounded-lg border border-[#3b4354] bg-[#282e39] text-[#9da6b9] hover:text-white hover:border-slate-500 transition-colors">
            <span className="material-symbols-outlined text-[20px]">bookmark</span>
          </button>
        </div>
      </div>
    </div>
  );
}
