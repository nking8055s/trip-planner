export const dynamic = "force-dynamic";
import { db } from "@/lib/db"
import { NextResponse } from "next/server"

export async function POST(req: Request) {
    try {
        const { listingId, businessId, name, phone, message } = await req.json()

        if (!listingId || !businessId || !name || !message) {
            return NextResponse.json({ message: "Missing required fields" }, { status: 400 })
        }

        const enquiry = await db.enquiry.create({
            data: {
                listingId,
                businessId,
                name,
                phone,
                message,
                status: "NEW"
            }
        })

        return NextResponse.json({ enquiry }, { status: 201 })
    } catch (error) {
        return NextResponse.json({ message: "Failed to send enquiry" }, { status: 500 })
    }
}
