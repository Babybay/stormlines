import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect, notFound } from "next/navigation";
import { FileText, ArrowLeft, Calendar, File as FileIcon } from "lucide-react";
import Link from "next/link";
import { DocumentViewer } from "@/components/portal/DocumentViewer";

interface ProjectPageProps {
    params: Promise<{ id: string }>;
}

export default async function ProjectDetailsPage({ params }: ProjectPageProps) {
    const { id } = await params;
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
        redirect("/portal");
    }

    const userId = (session.user as any).id;

    const project = await prisma.project.findFirst({
        where: {
            id,
            clientId: userId, // Ensure ownership
        },
        include: {
            documents: true,
            estimates: true,
        },
    });

    if (!project) {
        notFound();
    }

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 p-8">
            <header className="flex items-center gap-4 mb-8">
                <Link href="/portal/projects" className="p-2 rounded-full hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors">
                    <ArrowLeft className="w-5 h-5" />
                </Link>
                <div>
                    <div className="flex items-center gap-3">
                        <h1 className="text-2xl font-bold">{project.title}</h1>
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-medium border bg-white dark:bg-zinc-900 border-zinc-200">
                            {project.status}
                        </span>
                    </div>
                    <p className="text-muted-foreground text-sm mt-1">Project ID: {project.id}</p>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Content: Documents */}
                <div className="lg:col-span-2 space-y-6">
                    <section>
                        <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                            <FileText className="w-5 h-5" />
                            Project Documents
                        </h2>

                        {project.documents.length === 0 ? (
                            <div className="bg-white dark:bg-zinc-900 rounded-xl border border-dashed p-8 text-center">
                                <FileIcon className="w-10 h-10 mx-auto text-zinc-300 mb-2" />
                                <p className="text-muted-foreground">No documents uploaded yet.</p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 gap-6">
                                {project.documents.map((doc) => (
                                    <DocumentViewer
                                        key={doc.id}
                                        title={doc.title}
                                        type={doc.type}
                                        url={doc.url}
                                    />
                                ))}
                            </div>
                        )}
                    </section>
                </div>

                {/* Sidebar: Details & Estimates */}
                <div className="space-y-6">
                    <div className="bg-white dark:bg-zinc-900 rounded-xl border p-6 shadow-sm">
                        <h3 className="font-semibold mb-4">Project Overview</h3>
                        <div className="space-y-4 text-sm">
                            <div>
                                <span className="block text-muted-foreground text-xs">Description</span>
                                <p className="mt-1">{project.description || "No description."}</p>
                            </div>
                            <div>
                                <span className="block text-muted-foreground text-xs">Created At</span>
                                <div className="flex items-center gap-2 mt-1">
                                    <Calendar className="w-4 h-4 text-zinc-400" />
                                    <span>{new Date(project.createdAt).toLocaleDateString()}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-zinc-900 rounded-xl border p-6 shadow-sm">
                        <h3 className="font-semibold mb-4">Linked Estimates</h3>
                        {project.estimates.length === 0 ? (
                            <p className="text-muted-foreground text-sm">No estimates linked.</p>
                        ) : (
                            <ul className="space-y-3">
                                {project.estimates.map((est) => (
                                    <li key={est.id} className="border-b last:border-0 pb-2 last:pb-0">
                                        <div className="flex justify-between items-center text-sm">
                                            <span>{est.type}</span>
                                            <span className="font-mono text-xs bg-zinc-100 dark:bg-zinc-800 px-2 py-1 rounded">
                                                ${est.minCost.toLocaleString()}
                                            </span>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
