"use client";

import { signIn, useSession } from "next-auth/react";
import { Lock, Loader2 } from "lucide-react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

// Normally you'd wrap the app in SessionProvider, but for a single page we can just use the hook or client-side logic
// For cleaner architecture, we usually add SessionProvider in layout.tsx.
// Since we haven't done that yet, I'll assume we might need to add it, or just use the raw signIn function which works without provider for the action itself.

export default function PortalPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();

    // For this demo without SessionProvider we just rely on signIn redirect
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        const result = await signIn("credentials", {
            email,
            password,
            redirect: false,
        });

        if (result?.error) {
            alert("Login failed!");
            setIsLoading(false);
        } else {
            // Successful login
            const params = new URLSearchParams(window.location.search);
            const from = params.get("from");
            router.push(from || "/portal/dashboard");
            router.refresh();
            // Note: /portal/dashboard doesn't exist yet, we should probably create it or redirect home. 
            // For now let's redirect to home or stay here and show "Logged In" state.
        }
    };

    return (
        <main className="min-h-screen flex text-center flex-col items-center justify-center bg-zinc-100 dark:bg-zinc-950 p-4">
            <div className="w-full max-w-md bg-white dark:bg-zinc-900 rounded-xl shadow-lg p-8 space-y-8 border">
                <div className="flex flex-col items-center">
                    <div className="p-3 bg-zinc-100 dark:bg-zinc-800 rounded-full mb-4">
                        <Lock className="w-6 h-6 text-zinc-500" />
                    </div>
                    <h1 className="text-2xl font-bold">Client Portal</h1>
                    <p className="text-muted-foreground text-sm mt-2">
                        Access your project roadmap, invoices, and daily logs.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4 text-left">
                    <div>
                        <label className="block text-sm font-medium mb-1">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            id="email"
                            className="w-full p-2 rounded border bg-background"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            id="password"
                            className="w-full p-2 rounded border bg-background"
                            required
                        />
                    </div>
                    <button
                        disabled={isLoading}
                        className="w-full py-2 bg-zinc-900 text-white rounded font-medium hover:bg-zinc-800 disabled:opacity-50 flex items-center justify-center transition-colors"
                    >
                        {isLoading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
                        {isLoading ? "Authenticating..." : "Secure Login"}
                    </button>
                </form>

                <div className="text-sm">
                    Don't have an account?{" "}
                    <button
                        onClick={() => {
                            const params = new URLSearchParams(window.location.search);
                            const from = params.get("from");
                            router.push(`/auth/register${from ? `?from=${encodeURIComponent(from)}` : ""}`);
                        }}
                        className="text-zinc-900 dark:text-zinc-100 font-semibold hover:underline bg-transparent border-0 p-0 inline"
                    >
                        Create Account
                    </button>
                </div>
            </div>
        </main>
    );
}
