export const dynamic = "force-dynamic";import { db } from "@/lib/db"
import { notFound } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { EnquiryForm } from "@/components/forms/enquiry-form"

export default async function PackageDetailsPage({ params }: { params: { id: string } }) {
    const listing = await db.listing.findUnique({
        where: { id: params.id },
        include: { business: { select: { businessName: true, id: true } } }
    })

    if (!listing || listing.status !== "APPROVED") {
        notFound()
    }

    return (
        <div className="min-h-screen bg-muted/20">
            <div className="max-w-5xl mx-auto p-4 lg:p-8 grid gap-8 md:grid-cols-3">
                {/* Main Content */}
                <div className="md:col-span-2 space-y-6">
                    <div className="space-y-2">
                        <h1 className="text-3xl font-bold tracking-tight">{listing.title}</h1>
                        <p className="text-muted-foreground font-medium">Offered by {listing.business.businessName}</p>
                    </div>

                    <div className="h-64 md:h-96 bg-muted rounded-xl flex items-center justify-center text-muted-foreground border">
                        {listing.images?.length > 0 ? "Images" : "No images available"}
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-xl font-semibold">About this package</h2>
                        <div className="prose max-w-none text-muted-foreground whitespace-pre-wrap">
                            {listing.description}
                        </div>
                    </div>
                </div>

                {/* Sidebar / Booking / Enquiry Card */}
                <div className="space-y-6">
                    <Card className="sticky top-8">
                        <CardHeader className="pb-4 border-b">
                            <CardTitle className="flex justify-between items-end">
                                <span className="text-3xl font-bold">${listing.price}</span>
                                <span className="text-sm text-muted-foreground font-normal pb-1">/ {listing.duration} Days</span>
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="pt-6 space-y-4">
                            <Button className="w-full text-base py-6" size="lg" asChild>
                                <a href={`/customer/book/${listing.id}`}>Book Now</a>
                            </Button>
                            <p className="text-xs text-center text-muted-foreground">
                                You won't be charged yet.
                            </p>

                            <div className="relative py-4">
                                <div className="absolute inset-0 flex items-center">
                                    <span className="w-full border-t" />
                                </div>
                                <div className="relative flex justify-center text-xs uppercase">
                                    <span className="bg-card px-2 text-muted-foreground">Or</span>
                                </div>
                            </div>

                            {/* Enquiry Form component */}
                            <EnquiryForm listingId={listing.id} businessId={listing.business.id} />

                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
