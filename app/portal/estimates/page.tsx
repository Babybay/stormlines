import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { Calculator, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default async function EstimatesPage() {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
        redirect("/portal");
    }

    const userId = (session.user as any).id;

    const estimates = await prisma.estimate.findMany({
        where: {
            project: {
                clientId: userId,
            },
        },
        include: {
            project: true,
        },
        orderBy: {
            createdAt: "desc",
        },
    });

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
        }).format(amount);
    };

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 p-8">
            <header className="flex items-center gap-4 mb-8">
                <Link href="/portal/dashboard" className="p-2 rounded-full hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors">
                    <ArrowLeft className="w-5 h-5" />
                </Link>
                <div>
                    <h1 className="text-2xl font-bold flex items-center gap-2">
                        <Calculator className="w-6 h-6" />
                        My Estimates
                    </h1>
                    <p className="text-muted-foreground text-sm">Review cost estimations for your projects</p>
                </div>
            </header>

            {estimates.length === 0 ? (
                <div className="text-center py-20 bg-white dark:bg-zinc-900 rounded-xl border border-dashed">
                    <p className="text-muted-foreground">No estimates found.</p>
                    <Link href="/estimator" className="text-lime-600 hover:underline mt-2 inline-block">
                        Create a new estimate
                    </Link>
                </div>
            ) : (
                <div className="bg-white dark:bg-zinc-900 rounded-xl border shadow-sm overflow-hidden">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-zinc-100 dark:bg-zinc-800 border-b">
                            <tr>
                                <th className="p-4 font-medium">Project</th>
                                <th className="p-4 font-medium">Type</th>
                                <th className="p-4 font-medium">Est. Range</th>
                                <th className="p-4 font-medium">Date</th>
                                <th className="p-4 font-medium text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y">
                            {estimates.map((est) => (
                                <tr key={est.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors">
                                    <td className="p-4 font-medium">{est.project.title}</td>
                                    <td className="p-4">{est.type}</td>
                                    <td className="p-4 font-mono text-zinc-600 dark:text-zinc-400">
                                        {formatCurrency(est.minCost)} - {formatCurrency(est.maxCost)}
                                    </td>
                                    <td className="p-4 text-muted-foreground">
                                        {new Date(est.createdAt).toLocaleDateString()}
                                    </td>
                                    <td className="p-4 text-right">
                                        <button className="text-xs bg-zinc-900 text-white px-3 py-1.5 rounded hover:bg-zinc-700">
                                            View Details
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
