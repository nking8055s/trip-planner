import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import { db } from "@/lib/db"

export default async function BusinessListingsRedirectPage() {
    const session = await getServerSession(authOptions)

    if (!session || (session.user.role !== "BUSINESS" && session.user.role !== "ADMIN")) {
        redirect("/login")
    }

    const business = await db.business.findFirst({
        where: { userId: session.user.id }
    })

    if (!business) {
        redirect("/customer/register-business")
    }

    // Redirect to the appropriate nested page based on business type
    if (business.businessType === "HOTEL") {
        redirect(`/business/${business.id}/rooms`)
    } else {
        redirect(`/business/${business.id}/packages`)
    }
}
