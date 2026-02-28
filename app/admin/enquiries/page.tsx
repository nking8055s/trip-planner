import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import { db } from "@/lib/db"
import { AdminEnquiriesTable } from "@/components/admin/admin-enquiries-table"

export default async function AdminEnquiriesPage() {
    const session = await getServerSession(authOptions)

    if (!session || session.user.role !== "ADMIN") {
        redirect("/login")
    }

    const enquiries = await db.siteEnquiry.findMany({
        orderBy: { createdAt: 'desc' }
    })

    return (
        <div className="p-4 md:p-6 w-full max-w-6xl mx-auto space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Global Enquiries</h1>
                    <p className="text-muted-foreground text-sm mt-1">Manage leads captured from the main homepage enquiry form.</p>
                </div>
            </div>

            <AdminEnquiriesTable enquiries={enquiries} />
        </div>
    )
}
