import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import { db } from "@/lib/db"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"

export default async function AdminUsersPage() {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== "ADMIN") redirect("/login")

    const users = await db.user.findMany({
        orderBy: { createdAt: "desc" },
        include: {
            _count: {
                select: { bookings: true }
            },
            businesses: {
                select: { id: true, businessName: true, status: true }
            }
        }
    })

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">System Users</h1>
                    <p className="text-sm text-muted-foreground mr-4">Directory of all registered accounts (Customers, Businesses, Admins).</p>
                </div>
            </div>

            <div className="rounded-md border bg-card">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Email</TableHead>
                            <TableHead>Name</TableHead>
                            <TableHead>Role</TableHead>
                            <TableHead>Registered</TableHead>
                            <TableHead className="text-right">Entities</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {users.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={5} className="text-center h-24 text-muted-foreground">
                                    No users found.
                                </TableCell>
                            </TableRow>
                        ) : (
                            users.map((user) => (
                                <TableRow key={user.id}>
                                    <TableCell className="font-medium text-primary">
                                        {user.email}
                                    </TableCell>
                                    <TableCell className="text-muted-foreground">
                                        {user.name || "-"}
                                    </TableCell>
                                    <TableCell>
                                        <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase ${user.role === 'ADMIN' ? 'bg-purple-100 text-purple-700' :
                                            user.role === 'BUSINESS' ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-700'
                                            }`}>
                                            {user.role}
                                        </span>
                                    </TableCell>
                                    <TableCell className="text-muted-foreground text-xs">
                                        {user.createdAt.toLocaleDateString()}
                                    </TableCell>
                                    <TableCell className="text-right">
                                        {user.role === "CUSTOMER" && <span className="text-xs text-muted-foreground font-medium">{user._count.bookings} Bookings</span>}
                                        {user.role === "BUSINESS" && user.businesses && user.businesses.length > 0 && <span className="text-xs text-muted-foreground font-medium">{user.businesses[0].businessName} {user.businesses.length > 1 && `(+${user.businesses.length - 1})`}</span>}
                                        {user.role === "ADMIN" && <span className="text-xs text-muted-foreground">-</span>}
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
