import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { notFound, redirect } from "next/navigation"
import { db } from "@/lib/db"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ChevronLeft, Building2, Calendar, MapPin, Mail, Phone } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { BusinessStatusActions } from "@/components/admin/business-status-actions"

export default async function AdminBusinessDetailPage({
    params
}: {
    params: { id: string }
}) {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== "ADMIN") redirect("/login")

    const business = await db.business.findUnique({
        where: { id: params.id },
        include: {
            user: { select: { email: true, name: true, createdAt: true } },
            listings: {
                orderBy: { createdAt: "desc" }
            },
            bookings: {
                where: { bookingStatus: { in: ["CONFIRMED", "COMPLETED"] } }
            }
        }
    })

    if (!business) notFound()

    const totalRevenue = business.bookings.reduce((sum, b) => sum + b.totalAmount, 0)
    const isApproved = business.status === "APPROVED"

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-4">
                <Button variant="outline" size="icon" asChild className="h-8 w-8">
                    <Link href="/admin/businesses">
                        <ChevronLeft className="h-4 w-4" />
                    </Link>
                </Button>
                <div>
                    <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
                        {business.businessName}
                        <span className={`text-xs px-2 py-0.5 rounded font-bold uppercase ${business.status === 'PENDING' ? 'bg-yellow-100 text-yellow-700' :
                                business.status === 'APPROVED' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                            }`}>
                            {business.status}
                        </span>
                    </h1>
                    <p className="text-sm text-muted-foreground mr-4">Business Partner Profile</p>
                </div>
                <div className="ml-auto">
                    <BusinessStatusActions businessId={business.id} currentStatus={business.status} />
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <Card className="shadow-none border-muted">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                            <Building2 className="h-4 w-4" /> Company Details
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        <div className="flex items-center gap-2 text-sm">
                            <Mail className="h-4 w-4 text-muted-foreground" />
                            <span>{business.user.email}</span>
                        </div>
                        {business.phone && (
                            <div className="flex items-center gap-2 text-sm">
                                <Phone className="h-4 w-4 text-muted-foreground" />
                                <span>{business.phone}</span>
                            </div>
                        )}
                        <div className="flex items-center gap-2 text-sm text-muted-foreground mt-4">
                            <Calendar className="h-4 w-4" />
                            <span>Registered {business.user.createdAt.toLocaleDateString()}</span>
                        </div>
                    </CardContent>
                </Card>

                <Card className="shadow-none border-muted">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Performance Metrics</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        <div className="flex justify-between items-center text-sm border-b pb-2">
                            <span className="text-muted-foreground">Total Listings</span>
                            <span className="font-bold">{business.listings.length}</span>
                        </div>
                        <div className="flex justify-between items-center text-sm border-b pb-2">
                            <span className="text-muted-foreground">Active Bookings</span>
                            <span className="font-bold">{business.bookings.length}</span>
                        </div>
                        <div className="flex justify-between items-center text-sm pt-1">
                            <span className="text-muted-foreground">Revenue Generated</span>
                            <span className="font-bold text-primary">${totalRevenue.toFixed(2)}</span>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <div className="mt-8">
                <h3 className="text-lg font-semibold mb-4">Provided Packages</h3>
                {business.listings.length === 0 ? (
                    <div className="border rounded-md border-dashed p-8 text-center text-muted-foreground text-sm">
                        This business has not created any travel packages yet.
                    </div>
                ) : (
                    <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                        {business.listings.map(listing => (
                            <Card key={listing.id} className="shadow-none border-muted">
                                <CardHeader className="p-4 pb-2">
                                    <div className="flex justify-between items-start">
                                        <CardTitle className="text-base font-semibold line-clamp-1">{listing.title}</CardTitle>
                                        <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold uppercase ${listing.status === 'APPROVED' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                                            {listing.status}
                                        </span>
                                    </div>
                                </CardHeader>
                                <CardContent className="p-4 pt-2">
                                    <div className="flex justify-between items-center mt-2">
                                        <span className="text-sm font-bold">${listing.price.toFixed(2)}</span>
                                        <span className="text-xs text-muted-foreground">{listing.duration} Days</span>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}
            </div>

        </div>
    )
}
