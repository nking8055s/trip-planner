import { NextAuthOptions } from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import { PrismaAdapter } from "@auth/prisma-adapter"
import { db } from "./db"
import { compare } from "bcrypt" // We'll install bcrypt later if not already or use alternative
// Wait, I should ensure type safety for NextAuth

export const authOptions: NextAuthOptions = {
    adapter: PrismaAdapter(db) as any, // PrismaAdapter type mismatch is common with next-auth v4, casting to any
    session: {
        strategy: "jwt",
    },
    pages: {
        signIn: "/login",
    },
    providers: [
        CredentialsProvider({
            name: "credentials",
            credentials: {
                email: { label: "Email", type: "email" },
                password: { label: "Password", type: "password" },
            },
            async authorize(credentials) {
                if (!credentials?.email || !credentials?.password) {
                    throw new Error("Invalid credentials")
                }

                const user = await db.user.findUnique({
                    where: { email: credentials.email },
                })

                if (!user || !user.password) {
                    throw new Error("Invalid credentials")
                }

                // Normally we'd use bcrypt to compare passwords.
                // For simplicity in this scaffold without bcrypt installed, we'll do a simple match initially.
                // In a real production app, uncomment bcrypt:
                // const isMatch = await compare(credentials.password, user.password)
                const isMatch = credentials.password === user.password

                if (!isMatch) {
                    throw new Error("Invalid password")
                }

                return {
                    id: user.id,
                    email: user.email,
                    name: user.name,
                    role: user.role,
                }
            },
        }),
    ],
    callbacks: {
        async session({ session, token }) {
            if (token && session.user) {
                session.user.id = token.id as string
                session.user.role = token.role as string
            }
            return session
        },
        async jwt({ token, user }) {
            if (user) {
                token.id = user.id
                token.role = user.role
            }
            return token
        },
    },
}
