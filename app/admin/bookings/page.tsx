import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import { db } from "@/lib/db"
import Link from "next/link"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"

export default async function AdminBookingsPage() {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== "ADMIN") redirect("/login")

    const bookings = await db.booking.findMany({
        orderBy: { createdAt: "desc" },
        include: {
            customer: { select: { email: true, name: true } },
            business: { select: { businessName: true, id: true } },
            listing: { select: { title: true, id: true } }
        }
    })

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Platform Bookings</h1>
                    <p className="text-sm text-muted-foreground mr-4">Overview of all customer reservations.</p>
                </div>
            </div>

            <div className="rounded-md border bg-card">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Booking ID</TableHead>
                            <TableHead>Customer</TableHead>
                            <TableHead>Business</TableHead>
                            <TableHead>Package</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Total Amount</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {bookings.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={6} className="text-center h-24 text-muted-foreground">
                                    No bookings found.
                                </TableCell>
                            </TableRow>
                        ) : (
                            bookings.map((booking) => (
                                <TableRow key={booking.id}>
                                    <TableCell className="font-medium text-xs text-muted-foreground font-mono truncate max-w-[100px]" title={booking.id}>
                                        {booking.id.split('-')[0]}
                                    </TableCell>
                                    <TableCell className="truncate max-w-[150px]">
                                        {booking.customer.name || booking.customer.email}
                                    </TableCell>
                                    <TableCell className="text-muted-foreground truncate max-w-[150px]">
                                        <Link href={`/admin/businesses/${booking.business.id}`} className="hover:underline hover:text-foreground">
                                            {booking.business.businessName}
                                        </Link>
                                    </TableCell>
                                    <TableCell className="text-muted-foreground truncate max-w-[150px]">
                                        <Link href={`/p/${booking.listing.id}`} target="_blank" className="hover:underline hover:text-foreground">
                                            {booking.listing.title}
                                        </Link>
                                    </TableCell>
                                    <TableCell>
                                        <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase ${booking.bookingStatus === 'PENDING' ? 'bg-yellow-100 text-yellow-700' :
                                                booking.bookingStatus === 'CONFIRMED' ? 'bg-blue-100 text-blue-700' :
                                                    booking.bookingStatus === 'COMPLETED' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                                            }`}>
                                            {booking.bookingStatus}
                                        </span>
                                    </TableCell>
                                    <TableCell className="text-right font-medium">
                                        ${booking.totalAmount.toFixed(2)}
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}
