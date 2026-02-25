"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

export function DealTabs({ id }: { id: string }) {
  const pathname = usePathname();

  const tabs = [
    { href: `/deals/${id}`, label: 'Overview' },
    { href: `/deals/${id}/financials`, label: 'Financials' },
    { href: `/deals/${id}/documents`, label: 'Documents' },
    { href: `/deals/${id}/risk`, label: 'Risk & Notes' },
    { href: `/deals/${id}/community`, label: 'Community' },
  ];

  return (
    <div className="flex overflow-x-auto border-b border-slate-200 dark:border-[#282e39] gap-8 mb-8 no-scrollbar">
      {tabs.map((tab) => {
        const isActive = pathname === tab.href;
        return (
          <Link
            key={tab.href}
            href={tab.href}
            className={cn(
              "pb-3 border-b-2 font-medium text-sm tracking-wide whitespace-nowrap transition-colors",
              isActive
                ? "border-primary text-primary font-bold"
                : "border-transparent text-slate-500 dark:text-[#9da6b9] hover:text-slate-900 dark:hover:text-white hover:border-slate-300"
            )}
          >
            {tab.label}
          </Link>
        );
      })}
    </div>
  );
}
