"use client";

import Link from 'next/link';
import { Button } from "@/components/ui/Button";
import { useState } from 'react';
import { RequestIntroModal } from './RequestIntroModal';

export function DealHeader() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="flex flex-col gap-6 mb-8">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-[#9da6b9]">
        <Link href="/deals" className="hover:text-primary transition-colors">Deals</Link>
        <span className="material-symbols-outlined text-base">chevron_right</span>
        <Link href="#" className="hover:text-primary transition-colors">Technology</Link>
        <span className="material-symbols-outlined text-base">chevron_right</span>
        <span className="text-slate-900 dark:text-white font-medium">Project Falcon</span>
      </div>
      {/* Title & Actions */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 pb-6 border-b border-slate-200 dark:border-[#282e39]">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-4">
            <h1 className="text-3xl md:text-4xl font-black tracking-tight text-slate-900 dark:text-white">Project Falcon <span className="text-slate-400 dark:text-slate-600 font-normal ml-2 text-2xl">Series B</span></h1>
            <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 text-xs font-bold uppercase tracking-wider">Verified</span>
          </div>
          <p className="text-slate-500 dark:text-[#9da6b9] text-lg max-w-2xl">Fintech infrastructure scaling regional operations in MENA. Backed by YC and Sequoia.</p>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex flex-col items-end">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-1">Deal Score</span>
            <div className="flex items-center gap-3">
              <div className="relative size-12 flex items-center justify-center">
                <svg className="size-full -rotate-90" viewBox="0 0 36 36" xmlns="http://www.w3.org/2000/svg">
                  <path className="text-slate-200 dark:text-slate-700" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeDasharray="100, 100" strokeWidth="3"></path>
                  <path className="text-primary drop-shadow-[0_0_10px_rgba(19,91,236,0.5)]" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeDasharray="92, 100" strokeWidth="3"></path>
                </svg>
                <span className="absolute text-sm font-bold text-slate-900 dark:text-white">92</span>
              </div>
              <div className="text-left">
                <div className="text-sm font-bold text-slate-900 dark:text-white">Excellent</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">Top 5% percentile</div>
              </div>
            </div>
          </div>
          <Button size="lg" onClick={() => setIsModalOpen(true)} className="flex items-center gap-2 shadow-[0_0_15px_rgba(19,91,236,0.3)] hover:shadow-[0_0_20px_rgba(19,91,236,0.5)] cursor-pointer">
            <span>Request Intro</span>
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </Button>
        </div>
      </div>
      <RequestIntroModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
