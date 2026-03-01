export const dynamic = "force-dynamic";
import { db } from "@/lib/db"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { NextResponse } from "next/server"

export async function PATCH(req: Request, { params }: { params: { id: string } }) {
    try {
        const session = await getServerSession(authOptions)
        if (!session || session.user.role !== "ADMIN") {
            return new NextResponse("Unauthorized", { status: 401 })
        }

        const { status } = await req.json()

        if (!["PENDING", "APPROVED"].includes(status)) {
            return new NextResponse("Invalid status", { status: 400 })
        }

        const listing = await db.listing.update({
            where: { id: params.id },
            data: { status }
        })

        return NextResponse.json(listing)
    } catch (error) {
        console.error("[LISTING_UPDATE]", error)
        return new NextResponse("Internal Error", { status: 500 })
    }
}
