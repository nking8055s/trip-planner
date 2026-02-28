"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"

export function BusinessBookingsList({ initialBookings }: { initialBookings: any[] }) {
    const router = useRouter()
    const [bookings, setBookings] = React.useState(initialBookings)
    const [loadingId, setLoadingId] = React.useState<string | null>(null)

    const handleStatusChange = async (id: string, newStatus: string) => {
        setLoadingId(id)
        try {
            const res = await fetch("/api/business/bookings", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ bookingId: id, bookingStatus: newStatus }),
            })

            if (res.ok) {
                setBookings(bookings.map(b => b.id === id ? { ...b, bookingStatus: newStatus } : b))
                router.refresh()
            }
        } catch (e) {
            console.error(e)
        } finally {
            setLoadingId(null)
        }
    }

    if (bookings.length === 0) {
        return (
            <div className="text-center py-12 border border-dashed rounded-lg bg-muted/10">
                <p className="text-muted-foreground">You don't have any customer bookings yet.</p>
            </div>
        )
    }

    return (
        <div className="space-y-4 max-w-5xl">
            {bookings.map((booking) => (
                <div key={booking.id} className="border rounded-lg p-5 bg-card shadow-sm flex flex-col md:flex-row justify-between gap-4">
                    <div>
                        <h3 className="font-semibold text-lg">{booking.listing.title}</h3>
                        <p className="text-sm text-muted-foreground mt-1">Customer: {booking.customer.name || booking.customer.email}</p>
                        <div className="mt-4 grid grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
                            <div>
                                <span className="text-muted-foreground block text-xs">Travel Date</span>
                                <span className="font-medium">{new Date(booking.travelDate).toLocaleDateString()}</span>
                            </div>
                            <div>
                                <span className="text-muted-foreground block text-xs">Guests</span>
                                <span className="font-medium">{booking.peopleCount}</span>
                            </div>
                            <div>
                                <span className="text-muted-foreground block text-xs">Amount</span>
                                <span className="font-medium">${booking.totalAmount.toFixed(2)}</span>
                            </div>
                            <div>
                                <span className="text-muted-foreground block text-xs">Status</span>
                                <span className={`px-2 py-0.5 mt-1 inline-block rounded text-[10px] font-bold uppercase ${booking.bookingStatus === 'CONFIRMED' ? 'bg-green-100 text-green-700' :
                                        booking.bookingStatus === 'CANCELLED' ? 'bg-red-100 text-red-700' :
                                            booking.bookingStatus === 'COMPLETED' ? 'bg-blue-100 text-blue-700' :
                                                'bg-yellow-100 text-yellow-700'
                                    }`}>
                                    {booking.bookingStatus}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-row md:flex-col items-end justify-end gap-2 border-t md:border-t-0 md:border-l pt-4 md:pt-0 md:pl-4 mt-2 md:mt-0 min-w-[120px]">
                        {booking.bookingStatus === "PENDING" && (
                            <>
                                <Button
                                    size="sm"
                                    variant="default"
                                    className="w-full bg-green-600 hover:bg-green-700 text-white"
                                    disabled={loadingId === booking.id}
                                    onClick={() => handleStatusChange(booking.id, "CONFIRMED")}
                                >
                                    Confirm
                                </Button>
                                <Button
                                    size="sm"
                                    variant="outline"
                                    className="w-full text-red-600 hover:text-red-700 hover:bg-red-50"
                                    disabled={loadingId === booking.id}
                                    onClick={() => handleStatusChange(booking.id, "CANCELLED")}
                                >
                                    Reject
                                </Button>
                            </>
                        )}
                        {booking.bookingStatus === "CONFIRMED" && (
                            <Button
                                size="sm"
                                variant="outline"
                                className="w-full text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                                disabled={loadingId === booking.id}
                                onClick={() => handleStatusChange(booking.id, "COMPLETED")}
                            >
                                Mark Completed
                            </Button>
                        )}
                    </div>
                </div>
            ))}
        </div>
    )
}
