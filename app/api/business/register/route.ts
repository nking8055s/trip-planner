export const dynamic = "force-dynamic";
import { db } from "@/lib/db"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { NextResponse } from "next/server"

export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions)

        if (!session || !session.user) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
        }

        const { businessName, phone } = await req.json()

        if (!businessName) {
            return NextResponse.json({ message: "Business name is required" }, { status: 400 })
        }

        // Check if user already has a business
        const existingBusiness = await db.business.findFirst({
            where: { userId: session.user.id }
        })

        if (existingBusiness) {
            return NextResponse.json({ message: "You have already registered a business" }, { status: 409 })
        }

        // Create Business Profile
        const business = await db.business.create({
            data: {
                userId: session.user.id,
                businessName,
                phone,
                status: "PENDING"
            }
        })

        // Update User Role to BUSINESS
        await db.user.update({
            where: { id: session.user.id },
            data: { role: "BUSINESS" }
        })

        return NextResponse.json({ business }, { status: 201 })
    } catch (error) {
        console.error("Business registration error:", error)
        return NextResponse.json({ message: "Failed to register business" }, { status: 500 })
    }
}
