"use server";

import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function calculateEstimate(data: any) {
    // Mock calculation logic based on room and type
    // In a real app, this would be more complex
    let baseCost = 5000;

    if (data.type === 'New Build') baseCost *= 3;
    if (data.room === 'Kitchen') baseCost += 15000;
    if (data.room === 'Bathroom') baseCost += 10000;
    if (data.room === 'Basement') baseCost += 25000;

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));

    return {
        success: true,
        data: {
            estimatedCost: baseCost,
            minCost: baseCost * 0.9,
            maxCost: baseCost * 1.2
        }
    };
}

export async function getUserProjects() {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) return [];

    const userId = (session.user as any).id;

    return await prisma.project.findMany({
        where: { clientId: userId },
        select: { id: true, title: true }
    });
}

export async function saveEstimate(projectId: string, estimateData: any, costResult: any) {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
        return { success: false, message: "Unauthorized" };
    }

    try {
        await prisma.estimate.create({
            data: {
                projectId,
                type: `${estimateData.type} - ${estimateData.room}`,
                details: estimateData,
                minCost: costResult.minCost,
                maxCost: costResult.maxCost,
            }
        });

        revalidatePath("/portal/estimates");
        revalidatePath("/portal/projects/[id]");

        return { success: true };
    } catch (error) {
        console.error("Failed to save estimate:", error);
        return { success: false, message: "Database Error" };
    }
}
