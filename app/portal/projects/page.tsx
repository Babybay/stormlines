import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { FileText, ArrowLeft, MoreVertical, Calendar, ArrowRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default async function ProjectsPage() {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
        redirect("/portal");
    }

    const userId = (session.user as any).id;

    const projects = await prisma.project.findMany({
        where: {
            clientId: userId,
        },
        orderBy: {
            updatedAt: "desc",
        },
        include: {
            _count: {
                select: { estimates: true, documents: true }
            }
        }
    });

    const getStatusColor = (status: string) => {
        switch (status) {
            case "ACTIVE": return "text-lime-600 bg-lime-50 border-lime-200";
            case "COMPLETED": return "text-emerald-600 bg-emerald-50 border-emerald-200";
            case "INQUIRY": return "text-blue-600 bg-blue-50 border-blue-200";
            default: return "text-zinc-600 bg-zinc-50 border-zinc-200";
        }
    };

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 p-8">
            <header className="flex items-center gap-4 mb-8">
                <Link href="/portal/dashboard" className="p-2 rounded-full hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors">
                    <ArrowLeft className="w-5 h-5" />
                </Link>
                <div className="flex-1">
                    <h1 className="text-2xl font-bold flex items-center gap-2">
                        <FileText className="w-6 h-6" />
                        My Projects
                    </h1>
                    <p className="text-muted-foreground text-sm">Track progress and manage your construction projects</p>
                </div>
                <Link href="/estimator" className="bg-zinc-900 text-white px-4 py-2 rounded-md font-medium text-sm hover:bg-zinc-800">
                    New Project Inquiry
                </Link>
            </header>

            {projects.length === 0 ? (
                <div className="text-center py-20 bg-white dark:bg-zinc-900 rounded-xl border border-dashed">
                    <p className="text-muted-foreground">No projects found.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project) => (
                        <Link href={`/portal/projects/${project.id}`} key={project.id} className="group block h-full">
                            <article className="bg-white dark:bg-zinc-900 rounded-xl border p-6 shadow-sm hover:shadow-md transition-shadow h-full flex flex-col">
                                <div className="flex justify-between items-start mb-4">
                                    <span className={cn("px-2.5 py-1 rounded text-xs font-medium border", getStatusColor(project.status))}>
                                        {project.status.replace("_", " ")}
                                    </span>
                                    <button className="text-zinc-400 hover:text-zinc-600">
                                        <MoreVertical className="w-4 h-4" />
                                    </button>
                                </div>

                                <h3 className="font-bold text-lg mb-2 group-hover:text-lime-600 transition-colors">{project.title}</h3>
                                <p className="text-muted-foreground text-sm line-clamp-2 mb-6 flex-1">
                                    {project.description || "No description provided."}
                                </p>

                                <div className="flex items-center justify-between pt-4 border-t text-sm text-muted-foreground mt-auto">
                                    <div className="flex items-center gap-1">
                                        <Calendar className="w-3.5 h-3.5" />
                                        <span>{new Date(project.updatedAt).toLocaleDateString()}</span>
                                    </div>
                                    <div className="flex items-center gap-1 text-zinc-900 dark:text-zinc-200">
                                        <span className="font-medium">View Dashboard</span>
                                        <ArrowRight className="w-3.5 h-3.5" />
                                    </div>
                                </div>
                            </article>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}
