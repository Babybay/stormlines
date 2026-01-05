import Link from "next/link";
import { ArrowRight, Calendar, Phone } from "lucide-react";

export default function LuxuryPage() {
    return (
        <main className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
            <div className="w-full h-[60vh] bg-zinc-900 flex items-center justify-center text-white p-6">
                <div className="text-center max-w-3xl space-y-6">
                    <span className="text-sm tracking-widest uppercase border-b border-white/30 pb-2">Stormlines Private</span>
                    <h1 className="text-5xl md:text-7xl font-serif">Bespoke Living</h1>
                    <p className="text-lg md:text-xl text-zinc-300 font-light">
                        Architectural masterpieces and custom estates designed without compromise.
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-6 py-24">
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    <div className="space-y-6">
                        <h2 className="text-3xl font-bold">The Concierge Approach</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            Our luxury division handles every aspect of your project with white-glove service.
                            From initial architectural consulting to interior design coordination and final landscaping.
                            You have a single point of contact and total transparency.
                        </p>
                        <ul className="space-y-3 pt-4">
                            <li className="flex items-center text-sm font-medium"><div className="w-2 h-2 bg-black dark:bg-white rounded-full mr-3" /> Dedicated Project Manager</li>
                            <li className="flex items-center text-sm font-medium"><div className="w-2 h-2 bg-black dark:bg-white rounded-full mr-3" /> Priority Vendor Access</li>
                            <li className="flex items-center text-sm font-medium"><div className="w-2 h-2 bg-black dark:bg-white rounded-full mr-3" /> Weekly Progress Video Reports</li>
                        </ul>
                    </div>
                    <div className="bg-zinc-200 dark:bg-zinc-800 rounded-lg aspect-square flex items-center justify-center text-muted-foreground">
                        [Portfolio Showcase Image]
                    </div>
                </div>

                <div className="mt-24 text-center">
                    <div className="inline-flex flex-col sm:flex-row gap-4">
                        <Link href="/contact" className="inline-flex items-center justify-center px-8 py-4 bg-zinc-900 text-white rounded-none hover:bg-zinc-800 transition-colors">
                            <Calendar className="mr-2 w-4 h-4" /> Book Discovery Call
                        </Link>
                        <Link href="tel:+15550000000" className="inline-flex items-center justify-center px-8 py-4 border border-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors">
                            <Phone className="mr-2 w-4 h-4" /> direct Line
                        </Link>
                    </div>
                </div>
            </div>
        </main>
    );
}
