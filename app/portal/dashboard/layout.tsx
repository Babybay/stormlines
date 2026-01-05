import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import {
    LayoutDashboard,
    FileText,
    FolderOpen,
    MessageSquare,
    Settings,
    LogOut
} from "lucide-react";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";

export default async function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
        redirect("/portal");
    }

    const startYear = new Date().getFullYear();

    return (
        <div className="flex min-h-screen bg-zinc-50 dark:bg-zinc-950">
            {/* Sidebar */}
            <aside className="w-64 bg-white dark:bg-zinc-900 border-r hidden md:flex flex-col">
                <div className="p-6 border-b">
                    <h2 className="text-xl font-bold tracking-tight">STORMLINES</h2>
                    <p className="text-xs text-muted-foreground">Client Portal</p>
                </div>

                <nav className="flex-1 p-4 space-y-1">
                    <Link href="/portal/dashboard" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100">
                        <LayoutDashboard className="w-4 h-4" />
                        Dashboard
                    </Link>
                    <Link href="/portal/projects" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors">
                        <FolderOpen className="w-4 h-4" />
                        Projects
                    </Link>
                    <Link href="/portal/estimates" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors">
                        <FileText className="w-4 h-4" />
                        Estimates
                    </Link>
                    <Link href="/portal/messages" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors">
                        <MessageSquare className="w-4 h-4" />
                        Messages
                    </Link>
                    <Link href="/portal/settings" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors">
                        <Settings className="w-4 h-4" />
                        Settings
                    </Link>
                </nav>

                <div className="p-4 border-t">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="w-8 h-8 rounded-full bg-zinc-200 dark:bg-zinc-700 flex items-center justify-center font-bold">
                            {session.user.name?.[0] || "U"}
                        </div>
                        <div className="flex-1 overflow-hidden">
                            <p className="text-sm font-medium truncate">{session.user.name}</p>
                            <p className="text-xs text-muted-foreground truncate">{session.user.email}</p>
                        </div>
                    </div>
                    <Link href="/api/auth/signout" className="flex items-center gap-2 text-sm text-red-500 hover:text-red-600">
                        <LogOut className="w-4 h-4" />
                        Sign Out
                    </Link>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col">
                <header className="h-16 border-b bg-white dark:bg-zinc-900 flex items-center px-6 md:hidden">
                    <span className="font-bold">STORMLINES</span>
                </header>
                <main className="flex-1 p-6 overflow-auto">
                    {children}
                </main>
                <footer className="p-6 text-center text-xs text-muted-foreground border-t">
                    &copy; {startYear} Stormlines Contractor. All rights reserved.
                </footer>
            </div>
        </div>
    );
}
