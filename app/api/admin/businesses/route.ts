export const dynamic = "force-dynamic";
import { db } from "@/lib/db"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { NextResponse } from "next/server"

export async function GET() {
    try {
        const session = await getServerSession(authOptions)
        if (!session || session.user.role !== "ADMIN") {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
        }

        const businesses = await db.business.findMany({
            orderBy: { createdAt: "desc" },
            include: { user: { select: { name: true, email: true } } },
        })

        return NextResponse.json({ businesses })
    } catch (error) {
        return NextResponse.json({ message: "Failed to fetch businesses" }, { status: 500 })
    }
}

export async function PATCH(req: Request) {
    try {
        const session = await getServerSession(authOptions)
        if (!session || session.user.role !== "ADMIN") {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
        }

        const { businessId, status } = await req.json()

        if (!businessId || !status) {
            return NextResponse.json({ message: "Business ID and status required" }, { status: 400 })
        }

        const business = await db.business.update({
            where: { id: businessId },
            data: { status }
        })

        // If blocked, maybe revert user role? For now keep it simple, just update business status
        // If business is rejected, they can't publish listings as middleware / api should check business.status

        return NextResponse.json({ business })
    } catch (error) {
        return NextResponse.json({ message: "Failed to update business status" }, { status: 500 })
    }
}
