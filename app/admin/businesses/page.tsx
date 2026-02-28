import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import { db } from "@/lib/db"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { BusinessStatusActions } from "@/components/admin/business-status-actions"

export default async function AdminBusinessesPage() {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== "ADMIN") redirect("/login")

    const businesses = await db.business.findMany({
        orderBy: { createdAt: "desc" },
        include: {
            user: { select: { email: true, name: true } },
            _count: {
                select: {
                    listings: true,
                    bookings: true
                }
            }
        }
    })

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Business Management</h1>
                    <p className="text-sm text-muted-foreground mr-4">Approve, suspend, and view business partners.</p>
                </div>
            </div>

            <div className="rounded-md border bg-card">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Business Name</TableHead>
                            <TableHead>Owner Email</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Listings</TableHead>
                            <TableHead className="text-right">Bookings</TableHead>
                            <TableHead className="w-[150px]"></TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {businesses.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={6} className="text-center h-24 text-muted-foreground">
                                    No businesses found.
                                </TableCell>
                            </TableRow>
                        ) : (
                            businesses.map((business) => (
                                <TableRow key={business.id}>
                                    <TableCell className="font-medium">
                                        <Link href={`/admin/businesses/${business.id}`} className="hover:underline text-primary">
                                            {business.businessName}
                                        </Link>
                                    </TableCell>
                                    <TableCell>{business.user.email}</TableCell>
                                    <TableCell>
                                        <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase ${business.status === 'PENDING' ? 'bg-yellow-100 text-yellow-700' :
                                                business.status === 'APPROVED' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                                            }`}>
                                            {business.status}
                                        </span>
                                    </TableCell>
                                    <TableCell className="text-right">{business._count.listings}</TableCell>
                                    <TableCell className="text-right">{business._count.bookings}</TableCell>
                                    <TableCell className="text-right">
                                        <BusinessStatusActions businessId={business.id} currentStatus={business.status} />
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
