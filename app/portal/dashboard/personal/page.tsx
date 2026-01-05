import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatCurrency } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { ArrowRight, Clock, CheckCircle, AlertCircle } from "lucide-react";

export default async function PersonalDashboard() {
    const session = await getServerSession(authOptions);
    if (!session?.user) return null;

    const userId = (session.user as any).id;

    // Fetch data for Personal Dashboard
    const projects = await prisma.project.findMany({
        where: { clientId: userId },
        include: { _count: { select: { estimates: true, invoices: true, documents: true } } },
        orderBy: { updatedAt: 'desc' },
        take: 3
    });

    const pendingEstimates = await prisma.estimate.findMany({
        where: { project: { clientId: userId }, status: "Pending" },
        take: 5
    });

    const invoices = await prisma.invoice.findMany({
        where: { userId: userId },
        orderBy: { dueDate: 'asc' },
        take: 5
    });

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Personal Dashboard</h1>
                <p className="text-muted-foreground">Welcome back, {session.user.name}. Here is your project overview.</p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Active Projects</CardTitle>
                        <Clock className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{projects.filter(p => p.status === 'Active').length}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Pending Estimates</CardTitle>
                        <AlertCircle className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{pendingEstimates.length}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Unpaid Invoices</CardTitle>
                        <Clock className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-red-600">
                            {formatCurrency(invoices
                                .filter(i => i.status === 'PENDING')
                                .reduce((acc, curr) => acc + curr.amount, 0)
                            )}
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <div className="col-span-4 space-y-4">
                    <h2 className="text-xl font-bold">Recent Projects</h2>
                    {projects.map(project => (
                        <div key={project.id} className="p-4 border rounded-xl bg-card hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h3 className="font-semibold">{project.title}</h3>
                                    <p className="text-sm text-muted-foreground">{project.description || "No description"}</p>
                                    <div className="flex gap-2 mt-2">
                                        <span className="text-xs px-2 py-1 bg-zinc-100 dark:bg-zinc-800 rounded">{project.status}</span>
                                        <span className="text-xs px-2 py-1 bg-zinc-100 dark:bg-zinc-800 rounded">{project._count.estimates} Estimates</span>
                                        <span className="text-xs px-2 py-1 bg-zinc-100 dark:bg-zinc-800 rounded">{project._count.invoices} Invoices</span>
                                    </div>
                                </div>
                                <Link href={`/portal/projects/${project.id}`} className="text-sm font-medium text-blue-600 hover:underline flex items-center">
                                    View <ArrowRight className="w-4 h-4 ml-1" />
                                </Link>
                            </div>
                        </div>
                    ))}
                    {projects.length === 0 && <p className="text-muted-foreground">No projects yet.</p>}
                </div>

                <div className="col-span-3 space-y-4">
                    <h2 className="text-xl font-bold">Recent Invoices</h2>
                    <div className="space-y-2">
                        {invoices.length > 0 ? invoices.map(invoice => (
                            <div key={invoice.id} className="flex justify-between items-center p-3 border rounded-lg bg-card">
                                <div>
                                    <div className="font-medium">{formatCurrency(invoice.amount)}</div>
                                    <div className="text-xs text-muted-foreground">Due: {invoice.dueDate.toLocaleDateString()}</div>
                                </div>
                                <span className={`text-xs px-2 py-1 rounded font-medium ${invoice.status === 'PAID' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                    {invoice.status}
                                </span>
                            </div>
                        )) : (
                            <p className="text-sm text-muted-foreground">No invoices found.</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
