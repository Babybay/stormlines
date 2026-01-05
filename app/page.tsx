import Link from "next/link";
import { ArrowRight, Building2, Home as HomeIcon, ShieldCheck, Trophy, BadgeCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { FadeIn } from "@/components/ui/motion";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col bg-background text-foreground">
      {/* Hero / Authority Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 px-4 md:px-6 flex flex-col items-center text-center space-y-4">
        <FadeIn>
          <div className="flex items-center justify-center space-x-2 bg-muted/50 px-3 py-1 rounded-full text-sm font-medium w-fit mx-auto mb-4">
            <BadgeCheck className="w-4 h-4 text-green-600" />
            <span>Licensed & Insured Master Builders</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tighter sm:text-5xl xl:text-7xl/none">
            Build with Authority.
          </h1>
          <p className="max-w-[700px] text-muted-foreground md:text-xl mx-auto mt-4">
            Stormlines delivers premium construction solutions for residential luxury and commercial scale.
            Precision, speed, and transparency.
          </p>
        </FadeIn>
      </section>

      {/* Intent Routing */}
      <section className="grid md:grid-cols-2 gap-0 min-h-[50vh] w-full border-t">
        {/* Residential Path */}
        <Link href="/residential" className="group relative flex flex-col items-center justify-center p-12 hover:bg-muted/30 transition-colors border-b md:border-b-0 md:border-r border-border cursor-pointer overflow-hidden">
          <FadeIn delay={0.1} className="flex flex-col items-center space-y-4 z-10">
            <div className="p-4 rounded-full bg-blue-100/20 group-hover:bg-blue-100/40 transition-colors">
              <HomeIcon className="w-12 h-12 text-blue-600 dark:text-blue-400" />
            </div>
            <h2 className="text-3xl font-bold">Residential</h2>
            <p className="text-center text-muted-foreground max-w-sm">
              New builds, extensive renovations, and luxury finishes.
            </p>
            <div className="flex items-center text-blue-600 dark:text-blue-400 font-semibold mt-4 opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
              Start Your Project <ArrowRight className="ml-2 w-4 h-4" />
            </div>
          </FadeIn>
        </Link>

        {/* Commercial Path */}
        <Link href="/commercial" className="group relative flex flex-col items-center justify-center p-12 hover:bg-muted/30 transition-colors cursor-pointer overflow-hidden">
          <FadeIn delay={0.2} className="flex flex-col items-center space-y-4 z-10">
            <div className="p-4 rounded-full bg-orange-100/20 group-hover:bg-orange-100/40 transition-colors">
              <Building2 className="w-12 h-12 text-orange-600 dark:text-orange-400" />
            </div>
            <h2 className="text-3xl font-bold">Commercial</h2>
            <p className="text-center text-muted-foreground max-w-sm">
              Retail fit-outs, office spaces, and industrial scaling.
            </p>
            <div className="flex items-center text-orange-600 dark:text-orange-400 font-semibold mt-4 opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
              Contractor Capabilities <ArrowRight className="ml-2 w-4 h-4" />
            </div>
          </FadeIn>
        </Link>
      </section>

      {/* Social Proof / Signals */}
      <section className="w-full py-12 border-t bg-muted/10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-70 grayscale hover:grayscale-0 transition-all">
            <div className="flex items-center space-x-2">
              <ShieldCheck className="w-6 h-6" />
              <span className="font-semibold">Fully Bonded</span>
            </div>
            <div className="flex items-center space-x-2">
              <Trophy className="w-6 h-6" />
              <span className="font-semibold">Award Winning 2024</span>
            </div>
            <div className="flex items-center space-x-2">
              <Building2 className="w-6 h-6" />
              <span className="font-semibold">50+ Commercial Projects</span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
