import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatCurrency } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { ArrowRight, FileCheck, ShieldCheck } from "lucide-react";

export default async function BusinessDashboard() {
    const session = await getServerSession(authOptions);
    if (!session?.user) return null;
    const userId = (session.user as any).id;

    const complianceDocs = await prisma.complianceDoc.findMany({
        where: { userId: userId },
    });

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Business Dashboard</h1>
                    <p className="text-muted-foreground">Manage your commercial projects and compliance.</p>
                </div>
                <div className="px-4 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium">
                    Business Account
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Compliance Status</CardTitle>
                        <ShieldCheck className="h-4 w-4 text-green-600" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">
                            {complianceDocs.every(d => d.status === 'APPROVED') && complianceDocs.length > 0 ? "Compliant" : "Action Required"}
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">
                            {complianceDocs.filter(d => d.status === 'APPROVED').length} / {complianceDocs.length} Documents Approved
                        </p>
                    </CardContent>
                </Card>
            </div>

            <h2 className="text-xl font-bold">Compliance Documents</h2>
            <div className="border rounded-lg overflow-hidden">
                <table className="w-full text-sm">
                    <thead className="bg-zinc-50 dark:bg-zinc-800 border-b">
                        <tr>
                            <th className="px-4 py-3 text-left font-medium">Document</th>
                            <th className="px-4 py-3 text-left font-medium">Status</th>
                            <th className="px-4 py-3 text-left font-medium">Date</th>
                            <th className="px-4 py-3 text-right font-medium">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y">
                        {complianceDocs.map(doc => (
                            <tr key={doc.id} className="bg-white dark:bg-zinc-900">
                                <td className="px-4 py-3">{doc.title}</td>
                                <td className="px-4 py-3">
                                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${doc.status === 'APPROVED' ? 'bg-green-100 text-green-800' :
                                            doc.status === 'REJECTED' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                                        }`}>
                                        {doc.status}
                                    </span>
                                </td>
                                <td className="px-4 py-3 text-muted-foreground">{doc.createdAt.toLocaleDateString()}</td>
                                <td className="px-4 py-3 text-right">
                                    <button className="text-blue-600 hover:underline">View</button>
                                </td>
                            </tr>
                        ))}
                        {complianceDocs.length === 0 && (
                            <tr>
                                <td colSpan={4} className="px-4 py-8 text-center text-muted-foreground">No compliance documents required yet.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
