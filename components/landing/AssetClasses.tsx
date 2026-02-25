import Link from 'next/link';

export function AssetClasses() {
  return (
    <section id="asset-classes" className="py-24 bg-card-dark relative border-y border-white/5">
      {/* Decorative background pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: "radial-gradient(#4b5563 1px, transparent 1px)", backgroundSize: "32px 32px" }}>
      </div>
      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        <div className="md:flex md:items-center md:justify-between mb-12">
          <div className="min-w-0 flex-1">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Asset Classes</h2>
            <p className="mt-2 text-lg text-text-muted font-light">Curated opportunities across key sectors.</p>
          </div>
          <div className="mt-4 flex md:ml-4 md:mt-0">
            <button type="button" className="inline-flex items-center rounded bg-white/10 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-white/20">
              View all categories
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {/* Card 1: SME Cashflow */}
          <div className="group relative flex flex-col overflow-hidden rounded-xl border border-white/10 bg-background-dark/50 hover:bg-background-dark transition-all hover:shadow-2xl hover:shadow-primary/10">
            <div className="aspect-[16/9] sm:aspect-[2/1] lg:aspect-video w-full overflow-hidden bg-gray-800">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCZRPU3H5KRS2IhCHrwXrTP_tRa0zRWTzOLC7ZbEaRqwnipKekk3noc0rx36pUbZyO7GV0dStEnb1pJTCoJ8mh8SXx6cOxirkUtIJEJQC_NPtllN217GGRwuEtYD6wc_yLXUnw0fpAoVf9UqYOh8Gp9kQa_UAr63DJK3-SooDAalXqUSHuACU_OjKKE3KqZPNFjPl6RXjhXAofMiQDr0FLQoNlNLMpaNmVhIT3vbRpv-XB2mDS4k7Zk7dApTVHSyczWNpJeDfFMKEnZ" alt="SME Cashflow" className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105 opacity-80 group-hover:opacity-100" />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-center gap-2 mb-3">
                <span className="inline-flex items-center rounded-full bg-blue-400/10 px-2 py-1 text-xs font-medium text-blue-400 ring-1 ring-inset ring-blue-400/20">Yield Focused</span>
              </div>
              <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">
                <Link href="#">
                  <span className="absolute inset-0"></span>
                  SME Cashflow
                </Link>
              </h3>
              <p className="mt-2 text-sm text-text-muted line-clamp-3">
                High-yield debt and equity opportunities in established UAE small and medium enterprises with proven cash flow.
              </p>
            </div>
          </div>
          {/* Card 2: Real Estate */}
          <div className="group relative flex flex-col overflow-hidden rounded-xl border border-white/10 bg-background-dark/50 hover:bg-background-dark transition-all hover:shadow-2xl hover:shadow-primary/10">
            <div className="aspect-[16/9] sm:aspect-[2/1] lg:aspect-video w-full overflow-hidden bg-gray-800">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAylGeCUZy04THpTQHFa1DoDmEt4nD49PNHR9gwcHAuYgNphFEkNgN6jWhGjlynWzyEDtAmPuqHsiAhHTT1MUQuDmLTej4CoBTpzy9hQM13sEAA3PMMBQJedE0EYD1FwZWmABZ01lMASNY8ukoT_LGKqEJAanzMMhOKvmZoUczelL7wCR5Cu_tuHhqAVb_uk6IC6YHxYLlp6O-FxbKUFSDMambDS8vJ-1KpaxWtJU1vPoBwul7vfwCDwMXFuietHnkRTWrXCQSFcZqy" alt="Real Estate" className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105 opacity-80 group-hover:opacity-100" />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-center gap-2 mb-3">
                <span className="inline-flex items-center rounded-full bg-emerald-400/10 px-2 py-1 text-xs font-medium text-emerald-400 ring-1 ring-inset ring-emerald-400/20">Off-Market</span>
              </div>
              <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">
                <Link href="#">
                  <span className="absolute inset-0"></span>
                  Commercial Real Estate
                </Link>
              </h3>
              <p className="mt-2 text-sm text-text-muted line-clamp-3">
                Exclusive access to pre-market commercial towers, hospitality assets, and development land plots across Dubai & Abu Dhabi.
              </p>
            </div>
          </div>
          {/* Card 3: Startups */}
          <div className="group relative flex flex-col overflow-hidden rounded-xl border border-white/10 bg-background-dark/50 hover:bg-background-dark transition-all hover:shadow-2xl hover:shadow-primary/10">
            <div className="aspect-[16/9] sm:aspect-[2/1] lg:aspect-video w-full overflow-hidden bg-gray-800">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuA7yKhPSjjn8c15h7HY8aNN_bDdun0xWFg1UA9_9OqJ0bySjo7Avsz6uK_AhRQp72SpfKfRjjEWv1YhxHOn8LwW8ZhHSh1iaIyjmJIpTE4fkpfXhs7fV_oapG2d8syD3MX4KgqJwt7vMEU3VYJ1cBz8JusM9vLjRkA7AZ1YGa2igOvdxUAdSOJHJOv9yhAqedW3wNZBD5vclAmWCKi1OzSM6jvK2GHUPRmYEAUSjXi52uQWowhdr8tPH4GXXt0DtpedxlSS0NL2nU3O" alt="Startups" className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105 opacity-80 group-hover:opacity-100" />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-center gap-2 mb-3">
                <span className="inline-flex items-center rounded-full bg-purple-400/10 px-2 py-1 text-xs font-medium text-purple-400 ring-1 ring-inset ring-purple-400/20">Seed to Series B</span>
              </div>
              <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors">
                <Link href="#">
                  <span className="absolute inset-0"></span>
                  Venture & Startups
                </Link>
              </h3>
              <p className="mt-2 text-sm text-text-muted line-clamp-3">
                Direct allocation into high-growth technology startups in MENA. Curated rounds with led by top-tier VCs.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
