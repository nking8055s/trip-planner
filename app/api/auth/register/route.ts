export const dynamic = "force-dynamic";
import { db } from "@/lib/db"
import { NextResponse } from "next/server"
// In production, we'd use bcrypt to hash the password
// import { hash } from "bcrypt"

export async function POST(req: Request) {
    try {
        const { name, email, password } = await req.json()

        if (!email || !password) {
            return NextResponse.json(
                { message: "Email and password are required" },
                { status: 400 }
            )
        }

        const existingUser = await db.user.findUnique({
            where: { email },
        })

        if (existingUser) {
            return NextResponse.json(
                { message: "User with this email already exists" },
                { status: 409 }
            )
        }

        // const hashedPassword = await hash(password, 10)

        const user = await db.user.create({
            data: {
                name,
                email,
                password: password, // Store plain text for local demo, use hashedPassword in production
                role: "CUSTOMER", // Default role
            },
        })

        return NextResponse.json(
            { user: { id: user.id, name: user.name, email: user.email } },
            { status: 201 }
        )
    } catch (error) {
        console.error("Registration error:", error)
        return NextResponse.json(
            { message: "An error occurred during registration" },
            { status: 500 }
        )
    }
}
