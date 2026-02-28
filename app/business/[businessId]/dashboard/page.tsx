import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import { db } from "@/lib/db"
import { HotelDashboard } from "@/components/business/hotel/hotel-dashboard"
import { AgencyDashboard } from "@/components/business/agency/agency-dashboard"

export default async function BusinessDashboardPage({
    params,
}: {
    params: { businessId: string }
}) {
    const session = await getServerSession(authOptions)

    if (!session || session.user.role !== "BUSINESS") {
        redirect("/login")
    }

    // Fetch the specific business to determine its type
    const business = await db.business.findFirst({
        where: {
            id: params.businessId,
            userId: session.user.id
        }
    })

    // Security: Ensure the user actually owns this business
    if (!business) {
        redirect("/login")
    }

    return (
        <div className="flex-1 space-y-4 pt-4">
            {business.businessType === "HOTEL" && (
                <HotelDashboard business={business} />
            )}

            {business.businessType === "TRAVEL_AGENCY" && (
                <AgencyDashboard business={business} />
            )}
        </div>
    )
}
