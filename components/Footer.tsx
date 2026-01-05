import Link from "next/link";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";

export function Footer() {
    return (
        <footer className="w-full border-t bg-background text-muted-foreground">
            <div className="container px-4 py-12 grid md:grid-cols-4 gap-8 text-sm">
                <div className="space-y-4">
                    <h3 className="text-foreground font-bold text-lg">STORMLINES.</h3>
                    <p>
                        Master builders for the modern era. Residential luxury and commercial scale operations.
                    </p>
                </div>

                <div className="space-y-4">
                    <h4 className="text-foreground font-medium">Services</h4>
                    <ul className="space-y-2">
                        <li><Link href="/residential/luxury" className="hover:text-foreground transition-colors">Luxury Residential</Link></li>
                        <li><Link href="/residential/value" className="hover:text-foreground transition-colors">Home Renovations</Link></li>
                        <li><Link href="/commercial" className="hover:text-foreground transition-colors">Commercial Fit-outs</Link></li>
                        <li><Link href="/estimator" className="hover:text-foreground transition-colors">Cost Estimator</Link></li>
                    </ul>
                </div>

                <div className="space-y-4">
                    <h4 className="text-foreground font-medium">Company</h4>
                    <ul className="space-y-2">
                        <li><Link href="/portal" className="hover:text-foreground transition-colors">Client Portal</Link></li>
                        <li><Link href="#" className="hover:text-foreground transition-colors">Careers</Link></li>
                        <li><Link href="#" className="hover:text-foreground transition-colors">Privacy Policy</Link></li>
                        <li><Link href="#" className="hover:text-foreground transition-colors">Terms of Service</Link></li>
                    </ul>
                </div>

                <div className="space-y-4">
                    <h4 className="text-foreground font-medium">Connect</h4>
                    <div className="flex space-x-4">
                        <Link href="#" className="hover:text-foreground transition-colors"><Instagram className="w-5 h-5" /></Link>
                        <Link href="#" className="hover:text-foreground transition-colors"><Twitter className="w-5 h-5" /></Link>
                        <Link href="#" className="hover:text-foreground transition-colors"><Linkedin className="w-5 h-5" /></Link>
                        <Link href="#" className="hover:text-foreground transition-colors"><Facebook className="w-5 h-5" /></Link>
                    </div>
                    <p>123 Construction Ave.<br />Builder City, ST 12345</p>
                </div>
            </div>
            <div className="border-t py-6 text-center text-xs">
                © {new Date().getFullYear()} Stormlines Contractors. All rights reserved.
            </div>
        </footer>
    );
}
