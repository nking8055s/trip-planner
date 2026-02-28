import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"

export default async function CustomerDashboard() {
    const session = await getServerSession(authOptions)

    if (!session) {
        redirect("/login")
    }

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold tracking-tight mb-4">Customer Dashboard</h1>
            <p className="text-muted-foreground">Welcome back, {session.user.name || session.user.email}!</p>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
                <div className="rounded-lg border bg-card p-6 shadow-sm">
                    <h3 className="font-semibold">My Bookings</h3>
                    <p className="text-3xl font-bold mt-2">0</p>
                </div>
                <div className="rounded-lg border bg-card p-6 shadow-sm">
                    <h3 className="font-semibold">Saved Packages</h3>
                    <p className="text-3xl font-bold mt-2">0</p>
                </div>
            </div>
        </div>
    )
}
