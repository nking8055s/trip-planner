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
        const enquiry = await db.siteEnquiry.update({
            where: { id: params.id },
            data: { status }
        })

        return NextResponse.json(enquiry)
    } catch (e) {
        console.error(e)
        return new NextResponse("Internal Error", { status: 500 })
    }
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
    try {
        const session = await getServerSession(authOptions)
        if (!session || session.user.role !== "ADMIN") {
            return new NextResponse("Unauthorized", { status: 401 })
        }

        await db.siteEnquiry.delete({
            where: { id: params.id }
        })

        return new NextResponse("OK", { status: 200 })
    } catch (e) {
        console.error(e)
        return new NextResponse("Internal Error", { status: 500 })
    }
}
