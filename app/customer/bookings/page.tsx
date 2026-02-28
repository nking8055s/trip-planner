import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import { db } from "@/lib/db"

export default async function CustomerBookingsPage() {
    const session = await getServerSession(authOptions)

    if (!session) {
        redirect("/login")
    }

    const bookings = await db.booking.findMany({
        where: { customerId: session.user.id },
        orderBy: { createdAt: "desc" },
        include: {
            listing: { select: { title: true } },
            business: { select: { businessName: true, phone: true } }
        }
    })

    return (
        <div className="p-6 max-w-5xl mx-auto">
            <h1 className="text-2xl font-bold tracking-tight mb-6">My Bookings</h1>

            {bookings.length === 0 ? (
                <div className="text-center py-12 border border-dashed rounded-lg bg-muted/10">
                    <p className="text-muted-foreground">You haven't booked any trips yet.</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {bookings.map((booking) => (
                        <div key={booking.id} className="border rounded-lg p-5 bg-card shadow-sm flex flex-col md:flex-row justify-between gap-4">
                            <div>
                                <h3 className="font-semibold text-lg">{booking.listing.title}</h3>
                                <p className="text-sm text-muted-foreground mt-1">Provider: {booking.business.businessName}</p>
                                <div className="mt-4 grid grid-cols-2 gap-x-8 gap-y-2 text-sm">
                                    <div>
                                        <span className="text-muted-foreground">Travel Date:</span>
                                        <span className="font-medium ml-2">{new Date(booking.travelDate).toLocaleDateString()}</span>
                                    </div>
                                    <div>
                                        <span className="text-muted-foreground">Guests:</span>
                                        <span className="font-medium ml-2">{booking.peopleCount}</span>
                                    </div>
                                    <div>
                                        <span className="text-muted-foreground">Amount:</span>
                                        <span className="font-medium ml-2">${booking.totalAmount.toFixed(2)}</span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex flex-col items-end justify-between">
                                <div className="text-right">
                                    <p className="text-xs text-muted-foreground mb-1">Status</p>
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${booking.bookingStatus === 'CONFIRMED' ? 'bg-green-100 text-green-700' :
                                            booking.bookingStatus === 'CANCELLED' ? 'bg-red-100 text-red-700' :
                                                booking.bookingStatus === 'COMPLETED' ? 'bg-blue-100 text-blue-700' :
                                                    'bg-yellow-100 text-yellow-700'
                                        }`}>
                                        {booking.bookingStatus}
                                    </span>
                                </div>
                                {booking.business.phone && (
                                    <p className="text-xs text-muted-foreground mt-4">Support: {booking.business.phone}</p>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}
