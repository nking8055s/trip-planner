import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import { db } from "@/lib/db"

export default async function BusinessEnquiriesRedirectPage() {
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

    redirect(`/business/${business.id}/enquiries`)
}
