import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import { db } from "@/lib/db"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Building2, Ticket, Map } from "lucide-react"

export default async function AdminDashboardPage() {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== "ADMIN") redirect("/login")

    // Fetch aggregated data
    const [
        totalUsers,
        totalBusinesses,
        pendingBusinesses,
        totalBookings,
        totalRevenue,
        recentBusinesses,
        recentBookings
    ] = await Promise.all([
        db.user.count(),
        db.business.count(),
        db.business.count({ where: { status: "PENDING" } }),
        db.booking.count(),
        db.booking.aggregate({
            _sum: { totalAmount: true },
            where: { bookingStatus: { in: ["CONFIRMED", "COMPLETED"] } }
        }),
        db.business.findMany({
            take: 5,
            orderBy: { createdAt: "desc" },
            include: { user: { select: { email: true } } }
        }),
        db.booking.findMany({
            take: 5,
            orderBy: { createdAt: "desc" },
            include: {
                listing: { select: { title: true } },
                business: { select: { businessName: true } }
            }
        })
    ])

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold tracking-tight">Overview</h1>
                <p className="text-muted-foreground text-sm">Real-time metrics and recent activity for your marketplace.</p>
            </div>

            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
                <Card className="shadow-none border-muted">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Total Users</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{totalUsers}</div>
                    </CardContent>
                </Card>

                <Card className="shadow-none border-muted">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Total / Pending Businesses</CardTitle>
                        <Building2 className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{totalBusinesses} <span className="text-xl text-primary/60 font-medium">/ {pendingBusinesses}</span></div>
                    </CardContent>
                </Card>

                <Card className="shadow-none border-muted">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Total Bookings</CardTitle>
                        <Ticket className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{totalBookings}</div>
                    </CardContent>
                </Card>

                <Card className="shadow-none border-muted">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Total Revenue</CardTitle>
                        <span className="h-4 w-4 text-muted-foreground font-bold flex items-center justify-center">$</span>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">${(totalRevenue._sum.totalAmount || 0).toFixed(2)}</div>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7 mt-4">
                <Card className="col-span-4 shadow-none border-muted flex flex-col">
                    <CardHeader>
                        <CardTitle className="text-base font-semibold">Recent Bookings</CardTitle>
                    </CardHeader>
                    <CardContent className="flex-1">
                        {recentBookings.length === 0 ? (
                            <div className="flex h-32 items-center justify-center text-sm text-muted-foreground border rounded-md border-dashed">
                                No recent bookings.
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {recentBookings.map(b => (
                                    <div key={b.id} className="flex items-center justify-between border-b pb-2 last:border-0 last:pb-0">
                                        <div>
                                            <p className="text-sm font-medium">{b.listing.title}</p>
                                            <p className="text-xs text-muted-foreground">{b.business.businessName}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-sm font-bold">${b.totalAmount.toFixed(2)}</p>
                                            <span className="text-[10px] uppercase font-bold text-muted-foreground">{b.bookingStatus}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>

                <Card className="col-span-3 shadow-none border-muted flex flex-col">
                    <CardHeader>
                        <CardTitle className="text-base font-semibold">Recent Business Applications</CardTitle>
                    </CardHeader>
                    <CardContent className="flex-1">
                        {recentBusinesses.length === 0 ? (
                            <div className="flex h-32 items-center justify-center text-sm text-muted-foreground border rounded-md border-dashed">
                                No new businesses.
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {recentBusinesses.map(bus => (
                                    <div key={bus.id} className="flex flex-col gap-1 border-b pb-2 last:border-0 last:pb-0">
                                        <div className="flex items-center justify-between">
                                            <p className="text-sm font-medium">{bus.businessName}</p>
                                            <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase ${bus.status === 'PENDING' ? 'bg-yellow-100 text-yellow-700' :
                                                    bus.status === 'APPROVED' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                                                }`}>
                                                {bus.status}
                                            </span>
                                        </div>
                                        <p className="text-xs text-muted-foreground truncate">{bus.user.email}</p>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
