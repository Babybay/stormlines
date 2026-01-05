import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";

export default async function DashboardRouter() {
    const session = await getServerSession(authOptions);

    if (!session || !session.user) {
        redirect("/portal");
    }

    const user = await prisma.user.findUnique({
        where: { id: (session.user as any).id },
        select: { role: true, clientType: true }
    });

    if (!user) {
        redirect("/portal");
    }

    // Role Detection Logic
    if (user.role === 'CONTRACTOR') {
        redirect("/portal/advisor");
    }

    switch (user.clientType) {
        case 'BUSINESS':
            redirect("/portal/dashboard/business");
        case 'CORPORATE':
            redirect("/portal/dashboard/advisory");
        case 'PERSONAL':
        default:
            redirect("/portal/dashboard/personal");
    }
}
