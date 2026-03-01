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

        const { listingId, businessId, travelDate, peopleCount, totalAmount } = await req.json()

        if (!listingId || !businessId || !travelDate || !peopleCount || !totalAmount) {
            return NextResponse.json({ message: "Missing required fields" }, { status: 400 })
        }

        const booking = await db.booking.create({
            data: {
                listingId,
                businessId,
                customerId: session.user.id,
                travelDate: new Date(travelDate),
                peopleCount: parseInt(peopleCount.toString()),
                totalAmount: parseFloat(totalAmount.toString()),
                bookingStatus: "PENDING",
                paymentStatus: "PENDING"
            }
        })

        return NextResponse.json({ booking }, { status: 201 })
    } catch (error) {
        console.error("Booking error:", error)
        return NextResponse.json({ message: "Failed to create booking" }, { status: 500 })
    }
}
