import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Lock, FileText } from "lucide-react";

export default async function AdvisoryDashboard() {
    const session = await getServerSession(authOptions);
    if (!session?.user) return null;
    const userId = (session.user as any).id;

    const meetingNotes = await prisma.meetingNote.findMany({
        where: { userId: userId },
        orderBy: { date: 'desc' },
        take: 5
    });

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Advisory Workspace</h1>
                    <p className="text-muted-foreground">Confidential overview for Corporate & HNWI clients.</p>
                </div>
                <div className="px-4 py-2 bg-purple-50 text-purple-700 rounded-lg text-sm font-medium flex items-center gap-2">
                    <Lock className="w-4 h-4" /> Secure Channel Active
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                <div>
                    <h2 className="text-xl font-bold mb-4">Confidential Meeting Notes</h2>
                    <div className="space-y-4">
                        {meetingNotes.map(note => (
                            <div key={note.id} className="p-4 border border-zinc-200 dark:border-zinc-800 rounded-lg bg-zinc-50 dark:bg-zinc-900/50">
                                <div className="flex justify-between items-center mb-2">
                                    <h3 className="font-semibold">{note.title}</h3>
                                    <span className="text-xs text-muted-foreground">{note.date.toLocaleDateString()}</span>
                                </div>
                                <p className="text-sm text-muted-foreground line-clamp-3">{note.content}</p>
                            </div>
                        ))}
                        {meetingNotes.length === 0 && <p className="text-muted-foreground italic">No meeting notes available.</p>}
                    </div>
                </div>

                <div>
                    <h2 className="text-xl font-bold mb-4">Engagement Overview</h2>
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-base">Strategic Goals</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground">
                                Engagement goals and sensitive project details are protected here. Contact your advisor for updates.
                            </p>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
