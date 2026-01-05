import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { ArrowLeft, Search, Send } from "lucide-react";
import Link from "next/link";

export default async function MessagesPage() {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
        redirect("/portal");
    }

    // Mock data for display
    const threads = [
        { id: 1, name: "Support Team", lastMsg: "We received your inquiry.", time: "2h ago", active: true },
        { id: 2, name: "Project Manager", lastMsg: "The updated estimates are ready.", time: "1d ago", active: false },
    ];

    return (
        <div className="h-screen bg-zinc-50 dark:bg-zinc-950 flex flex-col">
            <header className="flex items-center gap-4 p-4 border-b bg-white dark:bg-zinc-900 shrink-0">
                <Link href="/portal/dashboard" className="p-2 rounded-full hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors">
                    <ArrowLeft className="w-5 h-5" />
                </Link>
                <h1 className="text-xl font-bold">Messages</h1>
            </header>

            <div className="flex flex-1 overflow-hidden">
                {/* Sidebar List */}
                <div className="w-80 border-r bg-white dark:bg-zinc-900 flex flex-col">
                    <div className="p-4 border-b">
                        <div className="relative">
                            <Search className="w-4 h-4 absolute left-3 top-3 text-zinc-400" />
                            <input
                                type="text"
                                placeholder="Search messages..."
                                className="w-full pl-9 pr-4 py-2 rounded-lg bg-zinc-100 dark:bg-zinc-800 border-none text-sm focus:ring-1 focus:ring-zinc-900"
                            />
                        </div>
                    </div>
                    <div className="flex-1 overflow-y-auto">
                        {threads.map((thread) => (
                            <div key={thread.id} className={`p-4 border-b cursor-pointer hover:bg-zinc-50 dark:hover:bg-zinc-800/50 ${thread.active ? 'bg-zinc-100 dark:bg-zinc-800' : ''}`}>
                                <div className="flex justify-between items-start mb-1">
                                    <span className="font-semibold text-sm">{thread.name}</span>
                                    <span className="text-xs text-muted-foreground">{thread.time}</span>
                                </div>
                                <p className="text-sm text-zinc-600 dark:text-zinc-400 truncate">{thread.lastMsg}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Chat Area */}
                <div className="flex-1 flex flex-col bg-zinc-50 dark:bg-zinc-950">
                    <div className="flex-1 p-8 flex flex-col items-center justify-center text-center text-zinc-400">
                        <div className="w-16 h-16 bg-zinc-200 dark:bg-zinc-800 rounded-full flex items-center justify-center mb-4">
                            <Send className="w-8 h-8 text-zinc-500" />
                        </div>
                        <h3 className="text-lg font-medium text-zinc-700 dark:text-zinc-300">Select a conversation</h3>
                        <p className="max-w-xs mt-2">Choose a thread from the sidebar to start messaging your project team.</p>
                    </div>

                    {/* Mock Input Area (Disabled) */}
                    <div className="p-4 bg-white dark:bg-zinc-900 border-t">
                        <div className="flex gap-2">
                            <input
                                type="text"
                                placeholder="Type a message..."
                                disabled
                                className="flex-1 px-4 py-3 rounded-lg border bg-zinc-50 dark:bg-zinc-800 disabled:opacity-50"
                            />
                            <button disabled className="p-3 bg-zinc-900 text-white rounded-lg disabled:opacity-50">
                                <Send className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
