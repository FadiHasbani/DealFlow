import { AppHeader } from "@/components/AppHeader";
import { DealHeader } from "@/components/DealHeader";
import { DealTabs } from "@/components/DealTabs";

export default async function DealLayout({ children, params }: { children: React.ReactNode, params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <div className="flex flex-col min-h-screen bg-background-light dark:bg-background-dark">
      <AppHeader />
      <main className="flex-1 w-full max-w-[1440px] mx-auto px-6 py-8">
        <DealHeader />
        <DealTabs id={id} />
        {children}
      </main>
    </div>
  );
}
