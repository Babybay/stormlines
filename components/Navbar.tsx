"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Menu, X, Phone } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const navLinks = [
    { href: "/residential", label: "Residential" },
    { href: "/commercial", label: "Commercial" },
    { href: "/estimator", label: "Estimator" },
    { href: "/portal", label: "Portal" },
];

export function Navbar() {
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-16 items-center justify-between px-4">
                {/* Logo */}
                <Link href="/" className="flex items-center space-x-2 font-bold text-xl tracking-tighter">
                    <span>STORMLINES.</span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={cn(
                                "transition-colors hover:text-foreground/80",
                                pathname?.startsWith(link.href) ? "text-foreground" : "text-foreground/60"
                            )}
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>

                {/* Action Button */}
                <div className="hidden md:flex items-center space-x-4">
                    <Link href="https://wa.me/081915660272" className="hidden lg:flex">
                        <Button variant="outline" size="sm">
                            <Phone className="mr-2 w-4 h-4" /> WhatsApp
                        </Button>
                    </Link>
                    <Link href="/estimator">
                        <Button size="sm">Get Estimate</Button>
                    </Link>
                </div>

                {/* Mobile Menu Toggle */}
                <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden border-t p-4 bg-background">
                    <nav className="flex flex-col space-y-4">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={() => setIsOpen(false)}
                                className={cn(
                                    "text-sm font-medium transition-colors hover:text-foreground/80",
                                    pathname?.startsWith(link.href) ? "text-foreground" : "text-foreground/60"
                                )}
                            >
                                {link.label}
                            </Link>
                        ))}
                        <div className="pt-4 flex flex-col space-y-2">
                            <Button variant="outline" className="w-full justify-start">
                                <Phone className="mr-2 w-4 h-4" /> Call Now
                            </Button>
                            <Link href="/estimator">
                                <Button className="w-full">Get Estimate</Button>
                            </Link>
                        </div>
                    </nav>
                </div>
            )}
        </header>
    );
}
