"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export type ActionState = {
    success?: boolean;
    error?: string;
    data?: any;
};

export async function submitEstimate(data: any): Promise<ActionState> {
    try {
        // In a real app, validate data with zod here
        console.log("Processing estimate:", data);

        // Simulate DB delay
        await new Promise((resolve) => setTimeout(resolve, 1000));

        // Example: Create estimate record if user is logged in
        // const estimate = await prisma.estimate.create({ ... })

        return { success: true, data: { estimatedCost: 15000 } };
    } catch (error) {
        console.error("Estimate Error:", error);
        return { error: "Failed to calculate estimate. Please try again." };
    }
}

export async function submitProposalRequest(formData: FormData): Promise<ActionState> {
    try {
        const email = formData.get("email");
        const details = formData.get("details");

        console.log("Received Proposal Request:", { email, details });

        // Simulate DB delay
        await new Promise((resolve) => setTimeout(resolve, 1500));

        // await prisma.project.create({ ... })

        return { success: true };
    } catch (error) {
        return { error: "Failed to submit proposal request." };
    }
}

export async function contactSubmission(formData: FormData): Promise<ActionState> {
    try {
        const email = formData.get("email");
        const message = formData.get("message");

        console.log("Contact Form:", { email, message });

        await new Promise((resolve) => setTimeout(resolve, 1000));

        return { success: true };
    } catch (error) {
        return { error: "Failed to send message" };
    }
}
