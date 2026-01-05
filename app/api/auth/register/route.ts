import { NextResponse } from "next/server";
import { hash } from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { z, ZodError } from "zod";

const userSchema = z.object({
    name: z.string().min(1, "Name is required"),
    email: z.string().min(1, "Email is required").email("Invalid email"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    role: z.enum(["CLIENT", "CONTRACTOR"]).optional(),
    clientType: z.enum(["PERSONAL", "BUSINESS", "CORPORATE"]).optional(),
    projectName: z.string().optional(),
});

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { email, password, name, role = "CLIENT", clientType = "PERSONAL", projectName } = userSchema.parse(body);

        // Check if email already exists
        console.time("reg_find_user");
        const existingUser = await prisma.user.findUnique({
            where: { email },
        });
        console.timeEnd("reg_find_user");

        if (existingUser) {
            return NextResponse.json(
                { user: null, message: "User with this email already exists" },
                { status: 409 }
            );
        }

        // Hash password
        console.time("reg_hash_pwd");
        const hashedPassword = await hash(password, 10);
        console.timeEnd("reg_hash_pwd");

        // Create new user (and optional project) transactionally
        console.time("reg_transaction");

        // Using explicit types to avoid implicit any errors if they arise
        const result = await prisma.$transaction(async (tx: any) => {
            const newUser = await tx.user.create({
                data: {
                    email,
                    name,
                    password: hashedPassword,
                    role: role as "CLIENT" | "CONTRACTOR",
                    clientType: role === "CLIENT" ? (clientType as "PERSONAL" | "BUSINESS" | "CORPORATE") : null,
                },
            });

            if (projectName) {
                await tx.project.create({
                    data: {
                        title: projectName,
                        clientId: newUser.id,
                        status: "INQUIRY",
                    },
                });
            }

            return newUser;
        });
        console.timeEnd("reg_transaction");

        // Remove password from response
        const { password: newUserPassword, ...rest } = result;

        return NextResponse.json(
            { user: rest, message: "User created successfully" },
            { status: 201 }
        );
    } catch (error) {
        console.error("Registration error:", error);
        if (error instanceof ZodError) {
            return NextResponse.json(
                { user: null, message: (error as any).errors[0].message },
                { status: 400 }
            );
        }
        return NextResponse.json(
            { user: null, message: "Something went wrong" },
            { status: 500 }
        );
    }
}
