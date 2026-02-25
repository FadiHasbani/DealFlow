"use client";

import { useState } from "react";
import { DealCard } from "@/components/DealCard";
import { DealsListView } from "@/components/DealsListView";
import { AppHeader } from "@/components/AppHeader";
import { Sidebar } from "@/components/Sidebar";

export default function DealsPage() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const deals = [
    {
      id: "1",
      title: "Downtown Dubai Mixed-Use Tower",
      location: "Dubai, UAE",
      score: 92,
      irr: "18.5%",
      minTicket: "$500k",
      duration: "4 Yrs",
      type: "Real Estate",
      verified: true,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD-72LiN7taNXNYwjs1FmltcE3Eha9EFBOkIrfFrHfUkvoSCNqZaBD_UW8ifyGGMs7iAF1gfEyYHXdA_MeYJ-SUGFtWzJkOfv48hLZG43Kc_fzYZI_un-CW3r5xZPHJJFGkZOkddse5UD2b8FJLFODqbdT92JoSF75v2KSaEyqllP4cBkmxuJJL8E7C5y7PpFIs3YHaPKt2IgeXWpE2JP4AzUq5e0ARKFrhkS7dB3gZWVJKMrkH7VoAaU7V5I_Ac1dseIr2ERfcloeH"
    },
    {
      id: "2",
      title: "FinTech Series B - Payments",
      location: "Abu Dhabi, UAE",
      score: 85,
      irr: "3.5x",
      minTicket: "$250k",
      duration: "Series B",
      type: "Tech",
      verified: false,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBFj2E7X0cHU39kOVIXYR0zVn0nXgCi-zZroiettEsc8HdifXb9p2GlTHHpy3fLa-1tnv6xGIMZAJ6o41ua0wJARJHlcYbg8WgIPfmGtC1gay501KVWLaA6YAaiv87wcXlFf1UVlFYWE8hVemWwHodd8pDhaNNfjAJMaZlXscTI2YZDz1xz4a30dGb_xIYbYEOvmueZ8Ef1hjbCwNlgMpAfZ7-HmXHo3VK6VpMf32aBjRcMOc8uOWiGV6EcHCFUdjip5hyPbkLKi-hQ"
    },
    {
      id: "3",
      title: "Renewable Infrastructure Fund IV",
      location: "Sharjah, UAE",
      score: 78,
      irr: "12%",
      minTicket: "$1M",
      duration: "7 Yrs",
      type: "Energy",
      verified: false,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCqnLVeZF5uXWFKDjQmYrCyBbTPW0J2DuVd3lYH1MMDWpSB6jPJLwEGjnQXI9Utkn4fyy8BX8OcIpS96BfcsLsyq77gcoWU4UBl2Ud0WLgQKB-OXUFgysVGxRVXq6FacLTPed_tkwODfBcAdDhsbdNa_uXONdsL7MDXobSLfKRqfU1qXoSFibNoA3xwjJswM02KMMJp4QQK2_vbZ2Lk3If5lnydMO-91mGyzzPDBvSGyYc6OsdSluQBnPYd4w9GzUML2o2JX6WB3XQS"
    },
    {
      id: "4",
      title: "Advanced Diagnostics Chain",
      location: "Dubai, UAE",
      score: 89,
      irr: "22%",
      minTicket: "$300k",
      duration: "5 Yrs",
      type: "Healthcare",
      verified: true,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBZ3qin0w61rOKRFat6w3hbaaNr2eZ9KS6Nj5iedhKnv3itUEN0TN2QzRttonbEQIzTzMpnj-dZzvWyY1Us3OsrXSmNVqAOq9adOduWlcaKagHFtsLduWK9Msifdz-D24kHHIIaBStw1Oeb9zfV9X857JJnht5UZyteMrlOMfutKY4L6JtOqJHKZPFoiDoopMmSORkwzO-QWF8zh2TlmuaIW0xNihsUURJojaM-9ezGyTcT7RgEepLpa0OXt7X4ol0hWqgViloIKBl7"
    },
    {
      id: "5",
      title: "DeFi Lending Protocol Seed",
      location: "Dubai, UAE",
      score: 65,
      irr: "5%",
      minTicket: "$12M",
      duration: "Seed",
      type: "Web3",
      verified: false,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBZg06aAl-PlgFw46zr_HsTbbizeTVwgZ_1jNvB0X_1M1NciTuBXwaQAIefxvbMbAD89wb9PoSm9OMioLvjP9otWqJN1jexo62ssM5Q98cxnhjD_FwYkTP0vvsMJNy96eNEyvCFahpqBAK72yhLdFFXAmQo2tcd7q1wk2kA3gGzEzqP2nshT0N2_lNTpIAO2syMyrKmrm3jnJPz7Xs17bM4aPbqZ9rZeNL_KdZBAqAHBKptU_fDqqA1kq435SCroD6gwGr-wxdDRyaS"
    },
    {
      id: "6",
      title: "Jebel Ali Logistics Hub",
      location: "Dubai, UAE",
      score: 81,
      irr: "9.2%",
      minTicket: "$750k",
      duration: "Yield",
      type: "Logistics",
      verified: false,
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDhSHitJAdmZq_ZbldGfic3l5lJRBJo5K9TDwks4vpcSTpJXET1WDqFAKn1ucMGLL3pcYFaPQU_Q82ScaQjori8NS2nKLCXGdGabF0xIkCLL5OnKoinXqviA-lbaYkUNyItdNUAITlFADUmPZuTIXs6o7Jcykl2JdQBpDNKU-xuquLtmfTnMTOMYW9-Pd-_6gfx--HMpHlJMRmEu-qMLp6qRaWjNJRCVRxr1fH24WCWltJ2npj2mFs-aLeR2WPq0aeOgbuXv4bCtHGA"
    }
  ];

  return (
    <div className="flex flex-col h-screen bg-background-light dark:bg-background-dark overflow-hidden">
      <AppHeader />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 flex flex-col h-full overflow-hidden relative bg-background-dark">
          {/* Content Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 px-8 py-6 sticky top-0 bg-background-dark/95 backdrop-blur z-10 border-b border-[#282e39]">
            <div>
              <h1 className="text-white text-2xl font-bold">Investment Opportunities</h1>
              <p className="text-[#9da6b9] text-sm mt-1">Found {deals.length} qualified deals matching your criteria</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative">
                <select className="form-select appearance-none rounded-lg border-[#3b4354] bg-[#1c2333] text-sm text-white focus:border-primary focus:ring-0 py-2 pl-3 pr-10 h-10">
                  <option>Recommended</option>
                  <option>Highest Return</option>
                  <option>Newest Added</option>
                  <option>Closing Soon</option>
                </select>
              </div>
              <div className="flex bg-[#1c2333] rounded-lg p-1 border border-[#3b4354]">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 rounded transition-colors ${viewMode === 'grid' ? 'bg-[#282e39] text-white shadow-sm' : 'text-[#9da6b9] hover:text-white'}`}
                >
                  <span className="material-symbols-outlined text-[20px]">grid_view</span>
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-1.5 rounded transition-colors ${viewMode === 'list' ? 'bg-[#282e39] text-white shadow-sm' : 'text-[#9da6b9] hover:text-white'}`}
                >
                  <span className="material-symbols-outlined text-[20px]">view_list</span>
                </button>
              </div>
            </div>
          </div>

          {/* Content */}
          {viewMode === 'grid' ? (
            <div className="flex-1 overflow-y-auto p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 pb-10">
                {deals.map(deal => (
                  <DealCard key={deal.id} {...deal} />
                ))}
              </div>
            </div>
          ) : (
            <DealsListView deals={deals} />
          )}
        </main>
      </div>
    </div>
  );
}
