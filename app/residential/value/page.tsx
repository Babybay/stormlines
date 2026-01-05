import Link from "next/link";
import { ArrowRight, Calculator, CheckCircle2 } from "lucide-react";

export default function ValuePage() {
    return (
        <main className="min-h-screen bg-background">
            <div className="py-16 md:py-24 bg-blue-50 dark:bg-blue-950/20">
                <div className="container mx-auto px-6 text-center">
                    <h1 className="text-4xl font-bold mb-4">Quality Renovations, Transparent Pricing</h1>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        Streamlined packages for kitchens, bathrooms, and home extensions.
                        Know your costs upfront.
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-6 py-16 grid gap-12">
                <div className="grid md:grid-cols-3 gap-8">
                    {/* Card 1 */}
                    <div className="border rounded-xl p-6 shadow-sm">
                        <div className="h-48 bg-zinc-100 dark:bg-zinc-800 rounded-lg mb-6"></div>
                        <h3 className="text-xl font-bold mb-2">Kitchen Refresh</h3>
                        <p className="text-muted-foreground text-sm mb-4">New cabinetry, counters, and lighting. 3-4 week timeline.</p>
                        <div className="text-blue-600 font-semibold">Est. $15k - $30k</div>
                    </div>
                    {/* Card 2 */}
                    <div className="border rounded-xl p-6 shadow-sm">
                        <div className="h-48 bg-zinc-100 dark:bg-zinc-800 rounded-lg mb-6"></div>
                        <h3 className="text-xl font-bold mb-2">Full Bathroom</h3>
                        <p className="text-muted-foreground text-sm mb-4">Complete gut and remodel. demo to finish.</p>
                        <div className="text-blue-600 font-semibold">Est. $10k - $20k</div>
                    </div>
                    {/* Card 3 */}
                    <div className="border rounded-xl p-6 shadow-sm">
                        <div className="h-48 bg-zinc-100 dark:bg-zinc-800 rounded-lg mb-6"></div>
                        <h3 className="text-xl font-bold mb-2">Basement Finish</h3>
                        <p className="text-muted-foreground text-sm mb-4">Add living space, value, and functionality.</p>
                        <div className="text-blue-600 font-semibold">Est. $40k+</div>
                    </div>
                </div>

                <div className="bg-zinc-900 text-white rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
                    <div>
                        <h2 className="text-2xl font-bold mb-2">Want a custom price?</h2>
                        <p className="text-zinc-400">Use our AI-powered estimator to get a rough quote in under 2 minutes.</p>
                    </div>
                    <Link href="/estimator" className="whitespace-nowrap px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-md font-medium transition-colors flex items-center">
                        <Calculator className="mr-2 w-4 h-4" /> Start Estimator
                    </Link>
                </div>
            </div>
        </main>
    );
}
