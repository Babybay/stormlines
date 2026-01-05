import Link from "next/link";
import { ArrowRight, Briefcase, Ruler, Truck } from "lucide-react";

export default function CommercialPage() {
    return (
        <main className="min-h-screen flex flex-col bg-background">
            <div className="bg-zinc-950 text-white py-24 px-6">
                <div className="container mx-auto max-w-6xl">
                    <h1 className="text-4xl md:text-6xl font-bold mb-6">Commercial Contracting</h1>
                    <p className="text-xl text-zinc-400 max-w-2xl">
                        Scalable workforce, rigorous compliance, and on-time delivery for retail, office, and industrial sectors.
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-6 py-16 grid md:grid-cols-3 gap-8">
                <div className="space-y-4 p-6 border rounded-lg bg-zinc-50 dark:bg-zinc-900/50">
                    <Briefcase className="w-10 h-10 text-orange-600" />
                    <h3 className="text-xl font-bold">Office Fit-outs</h3>
                    <p className="text-muted-foreground text-sm">
                        Modern workspaces designed for productivity. Quick turnaround times to minimize downtime.
                    </p>
                </div>
                <div className="space-y-4 p-6 border rounded-lg bg-zinc-50 dark:bg-zinc-900/50">
                    <Truck className="w-10 h-10 text-orange-600" />
                    <h3 className="text-xl font-bold">Industrial & Warehousing</h3>
                    <p className="text-muted-foreground text-sm">
                        Heavy-duty flooring, structural modifications, and large-scale facility maintenance.
                    </p>
                </div>
                <div className="space-y-4 p-6 border rounded-lg bg-zinc-50 dark:bg-zinc-900/50">
                    <Ruler className="w-10 h-10 text-orange-600" />
                    <h3 className="text-xl font-bold">Retail & Hospitality</h3>
                    <p className="text-muted-foreground text-sm">
                        High-traffic finishing, brand-aligned interiors, and code-compliant installations.
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-6 pb-24 text-center">
                <div className="bg-orange-50 dark:bg-orange-950/20 border border-orange-200 dark:border-orange-900 rounded-2xl p-12">
                    <h2 className="text-3xl font-bold mb-4">Ready to tender?</h2>
                    <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
                        Submit your RFP or project brief directly to our estimating team for a priority response.
                    </p>
                    <Link href="/portal?type=commercial" className="inline-flex items-center justify-center px-8 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 font-medium transition-colors">
                        Submit Proposal Request <ArrowRight className="ml-2 w-4 h-4" />
                    </Link>
                </div>
            </div>
        </main>
    );
}
