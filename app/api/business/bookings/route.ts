export const dynamic = "force-dynamic";
import { db } from "@/lib/db"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { NextResponse } from "next/server"

export async function PATCH(req: Request) {
    try {
        const session = await getServerSession(authOptions)
        if (!session || (session.user.role !== "BUSINESS" && session.user.role !== "ADMIN")) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
        }

        const { bookingId, bookingStatus } = await req.json()

        if (!bookingId || !bookingStatus) {
            return NextResponse.json({ message: "Booking ID and status required" }, { status: 400 })
        }

        // Ensure business owns this booking
        const business = await db.business.findFirst({
            where: { userId: session.user.id }
        })

        if (!business) {
            return NextResponse.json({ message: "Business not found" }, { status: 404 })
        }

        const booking = await db.booking.findUnique({
            where: { id: bookingId }
        })

        if (!booking || booking.businessId !== business.id) {
            return NextResponse.json({ message: "Booking not found or unauthorized" }, { status: 403 })
        }

        const updatedBooking = await db.booking.update({
            where: { id: bookingId },
            data: { bookingStatus }
        })

        return NextResponse.json({ booking: updatedBooking })
    } catch (error) {
        return NextResponse.json({ message: "Failed to update booking" }, { status: 500 })
    }
}
