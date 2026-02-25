import { MarketingHeader } from "@/components/MarketingHeader";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { AssetClasses } from "@/components/landing/AssetClasses";
import { CTA } from "@/components/landing/CTA";
import { Footer } from "@/components/landing/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 flex flex-col">
      <MarketingHeader />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative isolate overflow-hidden pt-14 pb-20 sm:pt-24 sm:pb-32">
          {/* Background Image */}
          <div
            aria-label="Abstract view of Dubai skyline at night with architectural lines"
            className="absolute inset-0 -z-10 h-full w-full object-cover opacity-20"
            role="img"
            style={{
              backgroundImage: "linear-gradient(to bottom, rgba(11, 15, 25, 0.8), #0B0F19), url('https://lh3.googleusercontent.com/aida-public/AB6AXuBNsOtfB4Nd6hVeSfhq0fKUmsy7NiR_eIEmObYkqwiDfqWSKabkuu3XxU4r3F151QGSwH0meka7HkIAqLzlmUs-ljLAsSYn30MI0x4DMCDCLQf3SEKcj--4QMAIDVciipTgNLT15BZG0ZA-sG1xaXph4o6SH9JhUdqh8Xsk6WFPCMj16DeKYhqdPdtnj4sxPXwEP5dzLlfNbfxXZHsZEvujxX68xCBgZa5UzehAT2NEQTiAXqurKRXOAr0NszPxtc29MTjllQqiaKMe')",
              backgroundSize: "cover",
              backgroundPosition: "center"
            }}
          >
          </div>

          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <div className="mb-6 inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary backdrop-blur-sm">
                <span>Invite Only • Q3 2024</span>
              </div>
              <h1 className="text-4xl font-black tracking-tight text-white sm:text-6xl lg:leading-[1.1]">
                Exclusive Access to <br/>
                <span className="text-primary">UAE Private Markets</span>
              </h1>
              <p className="mt-6 text-lg leading-8 text-text-muted font-light max-w-2xl mx-auto">
                The premier intelligence platform for curated investment opportunities. We connect institutional capital with verified off-market deals.
              </p>
              <div className="mt-10 flex items-center justify-center gap-x-6">
                <Button size="lg" className="h-12 px-8 text-base shadow-lg shadow-primary/25 hover:bg-primary/90 hover:-translate-y-0.5 transform transition-all cursor-pointer">
                  Request Access
                </Button>
                <Link href="#how-it-works" className="text-sm font-semibold leading-6 text-white hover:text-primary transition-colors flex items-center gap-1">
                  Learn more <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Trust Bar / Stats */}
          <div className="mx-auto mt-20 max-w-7xl px-6 lg:px-8 border-t border-white/5 pt-10">
            <dl className="grid grid-cols-1 gap-x-8 gap-y-8 text-center sm:grid-cols-3 lg:grid-cols-3">
              <div className="mx-auto flex max-w-xs flex-col gap-y-2 items-center">
                <span className="material-symbols-outlined text-primary text-[32px] mb-2">verified_user</span>
                <dt className="text-base leading-7 text-text-muted">100% Verified Deals</dt>
                <dd className="text-sm font-light tracking-wide text-slate-400">Vetted by internal committee</dd>
              </div>
              <div className="mx-auto flex max-w-xs flex-col gap-y-2 items-center relative sm:before:absolute sm:before:left-[-2rem] sm:before:top-1/4 sm:before:h-1/2 sm:before:w-px sm:before:bg-white/10 sm:after:absolute sm:after:right-[-2rem] sm:after:top-1/4 sm:after:h-1/2 sm:after:w-px sm:after:bg-white/10">
                <span className="material-symbols-outlined text-primary text-[32px] mb-2">balance</span>
                <dt className="text-base leading-7 text-text-muted">Neutral Due Diligence</dt>
                <dd className="text-sm font-light tracking-wide text-slate-400">Unbiased data rooms</dd>
              </div>
              <div className="mx-auto flex max-w-xs flex-col gap-y-2 items-center">
                <span className="material-symbols-outlined text-primary text-[32px] mb-2">handshake</span>
                <dt className="text-base leading-7 text-text-muted">Direct Founder Access</dt>
                <dd className="text-sm font-light tracking-wide text-slate-400">One-click intro requests</dd>
              </div>
            </dl>
          </div>
        </section>

        <HowItWorks />
        <AssetClasses />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
