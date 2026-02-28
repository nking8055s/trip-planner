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
import { ListingStatusActions } from "@/components/admin/listing-status-actions"

export default async function AdminListingsPage() {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== "ADMIN") redirect("/login")

    const listings = await db.listing.findMany({
        orderBy: { createdAt: "desc" },
        include: {
            business: { select: { businessName: true, id: true } }
        }
    })

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Listing Approvals</h1>
                    <p className="text-sm text-muted-foreground mr-4">Review and approve travel packages submitted by businesses.</p>
                </div>
            </div>

            <div className="rounded-md border bg-card">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Package Title</TableHead>
                            <TableHead>Business Name</TableHead>
                            <TableHead>Price</TableHead>
                            <TableHead>Duration</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Action</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {listings.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={6} className="text-center h-24 text-muted-foreground">
                                    No listings found.
                                </TableCell>
                            </TableRow>
                        ) : (
                            listings.map((listing) => (
                                <TableRow key={listing.id}>
                                    <TableCell className="font-medium max-w-[200px] truncate" title={listing.title}>
                                        <Link href={`/p/${listing.id}`} target="_blank" className="hover:underline text-primary">
                                            {listing.title}
                                        </Link>
                                    </TableCell>
                                    <TableCell className="text-muted-foreground truncate max-w-[200px]">
                                        <Link href={`/admin/businesses/${listing.business.id}`} className="hover:underline hover:text-foreground">
                                            {listing.business.businessName}
                                        </Link>
                                    </TableCell>
                                    <TableCell>${listing.price.toFixed(2)}</TableCell>
                                    <TableCell>{listing.duration} Days</TableCell>
                                    <TableCell>
                                        <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase ${listing.status === 'PENDING' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'
                                            }`}>
                                            {listing.status}
                                        </span>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <ListingStatusActions listingId={listing.id} currentStatus={listing.status} />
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
