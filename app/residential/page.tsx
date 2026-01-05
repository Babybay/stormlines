import Link from "next/link";
import { ArrowRight, Gem, Hammer } from "lucide-react";

export default function ResidentialPage() {
    return (
        <main className="min-h-screen flex flex-col bg-background">
            <div className="container mx-auto px-4 py-16 flex flex-col items-center text-center">
                <h1 className="text-4xl font-bold tracking-tight sm:text-6xl mb-4">Residential Projects</h1>
                <p className="text-muted-foreground text-lg max-w-2xl mb-12">
                    Choose the path that matches your project needs. From bespoke luxury homes to efficient renovation packages.
                </p>

                <div className="grid md:grid-cols-2 gap-8 w-full max-w-5xl">
                    {/* Luxury Path */}
                    <Link href="/residential/luxury" className="group rounded-2xl border bg-card text-card-foreground shadow-sm hover:shadow-lg transition-all p-8 flex flex-col items-start text-left">
                        <div className="p-3 rounded-lg bg-zinc-900 text-white mb-6">
                            <Gem className="w-8 h-8" />
                        </div>
                        <h3 className="text-2xl font-bold mb-2">Luxury & Custom</h3>
                        <p className="text-muted-foreground mb-8 flex-grow">
                            For full-scale architectural builds, custom estates, and high-end design requirements.
                            Full project management and concierge service.
                        </p>
                        <div className="flex items-center font-medium text-primary group-hover:translate-x-1 transition-transform">
                            Book Consultation <ArrowRight className="ml-2 w-4 h-4" />
                        </div>
                    </Link>

                    {/* Value Path */}
                    <Link href="/residential/value" className="group rounded-2xl border bg-card text-card-foreground shadow-sm hover:shadow-lg transition-all p-8 flex flex-col items-start text-left">
                        <div className="p-3 rounded-lg bg-blue-600 text-white mb-6">
                            <Hammer className="w-8 h-8" />
                        </div>
                        <h3 className="text-2xl font-bold mb-2">Renovations & Value</h3>
                        <p className="text-muted-foreground mb-8 flex-grow">
                            Cost-effective solutions for extensions, kitchen/bath remodels, and standard renovations.
                            Instant estimates available.
                        </p>
                        <div className="flex items-center font-medium text-primary group-hover:translate-x-1 transition-transform">
                            Get an Estimate <ArrowRight className="ml-2 w-4 h-4" />
                        </div>
                    </Link>
                </div>
            </div>
        </main>
    );
}
