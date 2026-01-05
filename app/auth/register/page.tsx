"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, Loader2, ArrowLeft, Building2, User } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function RegisterPage() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState<"CLIENT" | "CONTRACTOR">("CLIENT");
    const [clientType, setClientType] = useState<"PERSONAL" | "BUSINESS" | "CORPORATE">("PERSONAL");
    const [projectName, setProjectName] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);

        try {
            const res = await fetch("/api/auth/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name,
                    email,
                    password,
                    role,
                    clientType: role === "CLIENT" ? clientType : undefined,
                    projectName: role === "CLIENT" ? projectName : undefined
                }),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message || "Something went wrong");
            }

            // Redirect to login on success
            const params = new URLSearchParams(window.location.search);
            const from = params.get("from");
            router.push(`/portal?registered=true${from ? `&from=${encodeURIComponent(from)}` : ""}`);
        } catch (err) {
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError("An unknown error occurred");
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <main className="min-h-screen flex text-center flex-col items-center justify-center bg-zinc-100 dark:bg-zinc-950 p-4">
            <div className="w-full max-w-md bg-white dark:bg-zinc-900 rounded-xl shadow-lg p-8 space-y-8 border relative">
                <Link href="/portal" className="absolute top-4 left-4 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100">
                    <ArrowLeft className="w-5 h-5" />
                </Link>

                <div className="flex flex-col items-center">
                    <div className="p-3 bg-zinc-100 dark:bg-zinc-800 rounded-full mb-4">
                        <Lock className="w-6 h-6 text-zinc-500" />
                    </div>
                    <h1 className="text-2xl font-bold">Create Account</h1>
                    <p className="text-muted-foreground text-sm mt-2">
                        {role === "CLIENT" ? "Start your project journey" : "Join as a partner"}
                    </p>
                </div>

                {error && (
                    <div className="bg-red-50 text-red-600 p-3 rounded text-sm border border-red-200">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4 text-left">
                    {/* Role Selection */}
                    <div className="grid grid-cols-2 gap-3 mb-6">
                        <button
                            type="button"
                            onClick={() => setRole("CLIENT")}
                            className={cn(
                                "flex flex-col items-center justify-center p-4 rounded-lg border-2 transition-all",
                                role === "CLIENT"
                                    ? "border-zinc-900 bg-zinc-50 dark:border-white dark:bg-zinc-800"
                                    : "border-transparent bg-zinc-100 dark:bg-zinc-800/50 hover:bg-zinc-200 dark:hover:bg-zinc-800"
                            )}
                        >
                            <User className="w-6 h-6 mb-2" />
                            <span className="text-sm font-medium">Client</span>
                        </button>
                        <button
                            type="button"
                            onClick={() => setRole("CONTRACTOR")}
                            className={cn(
                                "flex flex-col items-center justify-center p-4 rounded-lg border-2 transition-all",
                                role === "CONTRACTOR"
                                    ? "border-zinc-900 bg-zinc-50 dark:border-white dark:bg-zinc-800"
                                    : "border-transparent bg-zinc-100 dark:bg-zinc-800/50 hover:bg-zinc-200 dark:hover:bg-zinc-800"
                            )}
                        >
                            <Building2 className="w-6 h-6 mb-2" />
                            <span className="text-sm font-medium">Contractor</span>
                        </button>
                    </div>

                    {role === "CLIENT" && (
                        <div className="mb-4">
                            <label className="block text-sm font-medium mb-1">Account Type</label>
                            <select
                                value={clientType}
                                onChange={(e) => setClientType(e.target.value as any)}
                                className="w-full p-2 rounded border bg-background"
                            >
                                <option value="PERSONAL">Personal</option>
                                <option value="BUSINESS">Business</option>
                                <option value="CORPORATE">Corporate / Advisory</option>
                            </select>
                        </div>
                    )}

                    <div>
                        <label className="block text-sm font-medium mb-1">Full Name</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full p-2 rounded border bg-background"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-1">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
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
                            className="w-full p-2 rounded border bg-background"
                            required
                            minLength={8}
                        />
                    </div>

                    {role === "CLIENT" && (
                        <div className="pt-2 border-t mt-4">
                            <label className="block text-sm font-medium mb-1">Project Name (Optional)</label>
                            <input
                                type="text"
                                value={projectName}
                                onChange={(e) => setProjectName(e.target.value)}
                                placeholder="e.g. My Dream Kitchen Renovation"
                                className="w-full p-2 rounded border bg-background"
                            />
                            <p className="text-xs text-muted-foreground mt-1">We'll create a new project workspace for you.</p>
                        </div>
                    )}

                    <button
                        disabled={isLoading}
                        className="w-full py-2 bg-zinc-900 text-white rounded font-medium hover:bg-zinc-800 disabled:opacity-50 flex items-center justify-center transition-colors mt-4"
                    >
                        {isLoading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
                        {isLoading ? "Create Account" : "Register"}
                    </button>
                </form>

                <div className="text-sm">
                    Already have an account?{" "}
                    <Link href="/portal" className="text-zinc-900 dark:text-zinc-100 font-semibold hover:underline">
                        Login
                    </Link>
                </div>
            </div>
        </main>
    );
}
