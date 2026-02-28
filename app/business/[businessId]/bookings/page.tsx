import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import { db } from "@/lib/db"
import { BusinessBookingsList } from "@/components/business/business-bookings-list"

export default async function BusinessBookingsPage({
    params
}: {
    params: { businessId: string }
}) {
    const session = await getServerSession(authOptions)

    if (!session || (session.user.role !== "BUSINESS" && session.user.role !== "ADMIN")) {
        redirect("/login")
    }

    const business = await db.business.findFirst({
        where: {
            id: params.businessId,
            userId: session.user.id
        }
    })

    if (!business) {
        redirect("/business/dashboard")
    }

    const bookings = await db.booking.findMany({
        where: { businessId: business.id },
        orderBy: { createdAt: "desc" },
        include: {
            listing: { select: { title: true } },
            customer: { select: { name: true, email: true } }
        }
    })

    return (
        <div className="p-4 md:p-6 w-full">
            <div className="mb-6 flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Customer Bookings</h1>
                    <p className="text-muted-foreground text-sm mt-1">Manage and confirm reservations from customers.</p>
                </div>
            </div>

            <BusinessBookingsList initialBookings={bookings} />
        </div>
    )
}
