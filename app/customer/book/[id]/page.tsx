import { db } from "@/lib/db"
import { notFound, redirect } from "next/navigation"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { BookingForm } from "@/components/forms/booking-form"

export default async function BookingPage({ params }: { params: { id: string } }) {
    const session = await getServerSession(authOptions)

    if (!session) {
        redirect(`/login?callbackUrl=/book/${params.id}`)
    }

    const listing = await db.listing.findUnique({
        where: { id: params.id },
        include: { business: { select: { businessName: true, id: true } } }
    })

    if (!listing || listing.status !== "APPROVED") {
        notFound()
    }

    return (
        <div className="min-h-screen bg-muted/20 py-12 px-4">
            <div className="max-w-3xl mx-auto space-y-8">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Complete your booking</h1>
                    <p className="text-muted-foreground mt-2">You're booking <strong>{listing.title}</strong> by {listing.business.businessName}.</p>
                </div>

                <BookingForm listing={listing} />
            </div>
        </div>
    )
}
