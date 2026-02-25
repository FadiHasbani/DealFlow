export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-background-light dark:bg-background-dark relative">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center mb-16">
          <h2 className="text-base font-semibold leading-7 text-primary">Process</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">Institutional-grade deal flow</p>
          <p className="mt-4 text-lg leading-8 text-text-muted font-light">
            We streamline the chaotic private market into a linear, transparent process.
          </p>
        </div>
        <div className="mx-auto max-w-2xl lg:max-w-none">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {/* Step 1 */}
            <div className="glass-card rounded-xl p-8 transition-all hover:border-primary/50 group relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="text-8xl font-black text-white">01</span>
              </div>
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded bg-primary/20 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                <span className="material-symbols-outlined">search</span>
              </div>
              <h3 className="text-xl font-bold leading-tight text-white mb-2">Discover</h3>
              <p className="text-sm text-text-muted leading-relaxed">
                Filter opportunities by sector, ticket size, and yield. Our algorithm matches you with deals fitting your thesis.
              </p>
            </div>
            {/* Step 2 */}
            <div className="glass-card rounded-xl p-8 transition-all hover:border-primary/50 group relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="text-8xl font-black text-white">02</span>
              </div>
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded bg-primary/20 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                <span className="material-symbols-outlined">analytics</span>
              </div>
              <h3 className="text-xl font-bold leading-tight text-white mb-2">Evaluate</h3>
              <p className="text-sm text-text-muted leading-relaxed">
                Access standardized investment memos and neutral data rooms. Deep dive into financials without the noise.
              </p>
            </div>
            {/* Step 3 */}
            <div className="glass-card rounded-xl p-8 transition-all hover:border-primary/50 group relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="text-8xl font-black text-white">03</span>
              </div>
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded bg-primary/20 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                <span className="material-symbols-outlined">connect_without_contact</span>
              </div>
              <h3 className="text-xl font-bold leading-tight text-white mb-2">Intro</h3>
              <p className="text-sm text-text-muted leading-relaxed">
                Request a direct introduction to the deal owner or founder with one click. No brokers, no middlemen.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
