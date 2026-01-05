import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { prisma } from "@/lib/prisma";
import { compare } from "bcryptjs";

export const authOptions: NextAuthOptions = {
    // adapter: PrismaAdapter(prisma), // Uncomment if using adapter with real DB
    session: {
        strategy: "jwt",
    },
    pages: {
        signIn: "/portal",
    },
    providers: [
        CredentialsProvider({
            name: "Credentials",
            credentials: {
                email: { label: "Email", type: "email" },
                password: { label: "Password", type: "password" },
            },
            async authorize(credentials) {
                console.time("auth_authorize");
                if (!credentials?.email || !credentials?.password) {
                    return null;
                }

                console.time("auth_find_user");
                const user = await prisma.user.findUnique({
                    where: {
                        email: credentials.email,
                    },
                });
                console.timeEnd("auth_find_user");

                if (!user) {
                    console.timeEnd("auth_authorize");
                    return null;
                }

                console.time("auth_compare_pwd");
                const isPasswordValid = await compare(
                    credentials.password,
                    user.password
                );
                console.timeEnd("auth_compare_pwd");

                console.timeEnd("auth_authorize");

                if (!isPasswordValid) {
                    return null;
                }

                return {
                    id: user.id + "",
                    email: user.email,
                    name: user.name,
                    role: user.role,
                };
            },
        }),
    ],
    callbacks: {
        async session({ session, token }) {
            return {
                ...session,
                user: {
                    ...session.user,
                    id: token.id,
                    role: token.role,
                },
            };
        },
        async jwt({ token, user }) {
            if (user) {
                return {
                    ...token,
                    id: user.id,
                    role: (user as any).role,
                };
            }
            return token;
        },
    },
};
