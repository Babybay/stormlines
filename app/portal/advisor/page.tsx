import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatCurrency } from "@/lib/utils";
import Link from "next/link";
import { Users, FileText, ArrowRight, Shield, ShieldAlert, ShieldCheck } from "lucide-react";
import { redirect } from "next/navigation";

export default async function AdvisorWorkspace() {
    const session = await getServerSession(authOptions);
    if (!session?.user) redirect("/portal");

    // Ensure only CONTRACTOR/ADMIN can access
    const userRole = (session.user as any).role;

    // For safety, let's fetch user's role
    const currentUser = await prisma.user.findUnique({ where: { id: (session.user as any).id } });

    if (currentUser?.role !== 'CONTRACTOR') {
        redirect("/portal/dashboard");
    }

    const clients = await prisma.user.findMany({
        where: { role: 'CLIENT' },
        include: {
            projects: true,
            // Removed _count for now to avoid build issues with prisma types
        },
        orderBy: { createdAt: 'desc' }
    });

    const pendingInquiries = await prisma.project.findMany({
        where: { status: 'INQUIRY' },
        include: { client: true }
    });

    return (
        <div className="min-h-screen bg-zinc-950 text-zinc-100 p-8">
            <header className="mb-8 flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold">Advisor Workspace</h1>
                    <p className="text-zinc-400">Manage client relationships and workflows.</p>
                </div>
                <Link href="/portal/dashboard" className="text-sm text-zinc-400 hover:text-white">
                    Switch to Client View
                </Link>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl">
                    <h3 className="text-sm text-zinc-400 font-medium mb-1">Total Clients</h3>
                    <div className="text-3xl font-bold">{clients.length}</div>
                </div>
                <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl">
                    <h3 className="text-sm text-zinc-400 font-medium mb-1">Pending Inquiries</h3>
                    <div className="text-3xl font-bold text-blue-400">{pendingInquiries.length}</div>
                </div>
                <div className="bg-zinc-900 border border-zinc-800 p-4 rounded-xl">
                    <h3 className="text-sm text-zinc-400 font-medium mb-1">Corporate / Advisory</h3>
                    <div className="text-3xl font-bold text-purple-400">{clients.filter((c: any) => c.clientType === 'CORPORATE').length}</div>
                </div>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                <div className="col-span-2 space-y-6">
                    <h2 className="text-xl font-bold flex items-center gap-2"><Users className="w-5 h-5" /> Client Directory</h2>
                    <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
                        <table className="w-full text-sm text-left">
                            <thead className="bg-zinc-800/50 text-zinc-400">
                                <tr>
                                    <th className="p-4">Client Name</th>
                                    <th className="p-4">Type</th>
                                    <th className="p-4">Projects</th>
                                    <th className="p-4 text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-800">
                                {clients.map((client: any) => (
                                    <tr key={client.id} className="hover:bg-zinc-800/30 transition-colors">
                                        <td className="p-4">
                                            <div className="font-medium text-white">{client.name}</div>
                                            <div className="text-xs text-zinc-500">{client.email}</div>
                                        </td>
                                        <td className="p-4">
                                            <span className={`px-2 py-1 rounded text-xs font-medium ${client.clientType === 'CORPORATE' ? 'bg-purple-900/30 text-purple-400' :
                                                client.clientType === 'BUSINESS' ? 'bg-blue-900/30 text-blue-400' :
                                                    'bg-zinc-800 text-zinc-400'
                                                }`}>
                                                {client.clientType}
                                            </span>
                                        </td>
                                        <td className="p-4">{client.projects.length} Active</td>
                                        <td className="p-4 text-right">
                                            <button className="text-lime-400 hover:text-lime-300">Manage</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="space-y-6">
                    <h2 className="text-xl font-bold flex items-center gap-2"><Shield className="w-5 h-5" /> Pending Actions</h2>
                    <div className="space-y-3">
                        {pendingInquiries.map((p: any) => (
                            <div key={p.id} className="p-4 bg-zinc-900 border border-zinc-800 rounded-xl">
                                <div className="flex justify-between items-start mb-2">
                                    <span className="px-2 py-0.5 bg-blue-900/30 text-blue-400 text-xs rounded">Inquiry</span>
                                    <span className="text-xs text-zinc-500">{p.createdAt.toLocaleDateString()}</span>
                                </div>
                                <h3 className="font-medium text-white mb-1">{p.title}</h3>
                                <p className="text-sm text-zinc-400 mb-3">Client: {p.client.name}</p>
                                <button className="w-full py-2 bg-zinc-100 text-zinc-900 rounded font-medium text-sm hover:bg-white text-center block">
                                    Create Estimate
                                </button>
                            </div>
                        ))}
                        {pendingInquiries.length === 0 && <p className="text-zinc-500 text-sm">No pending inquiries.</p>}
                    </div>
                </div>
            </div>
        </div>
    );
}
