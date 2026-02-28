import { db } from "@/lib/db"
import Link from "next/link"
import { Button } from "@/components/ui/button"

import { HeroCarousel } from "@/components/home/hero-carousel"
import { LeadEnquiryForm } from "@/components/home/lead-enquiry-form"

export default async function Home() {
    // Fetch active banners for the top of the homepage
    const carouselSlides = await db.carouselSlide.findMany({
        where: { isActive: true },
        orderBy: { order: "asc" }
    })

    // Fetch only approved listings from the database
    const listings = await db.listing.findMany({
        where: { status: "APPROVED" },
        orderBy: { createdAt: "desc" },
        include: { business: { select: { businessName: true } } },
        take: 8, // Show top 8 on home page to make room for form
    })

    return (
        <main className="min-h-screen bg-muted/40 p-4 lg:p-6">
            <div className="mx-auto max-w-6xl space-y-6">
                <header className="flex items-center justify-between pb-4 border-b">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Travel Marketplace</h1>
                        <p className="text-sm text-muted-foreground mt-1">
                            Browse, manage, and book curated travel experiences.
                        </p>
                    </div>
                    <div className="flex gap-2">
                        <Button asChild variant="outline">
                            <Link href="/customer/register-business">Become a Partner</Link>
                        </Button>
                        <Button asChild>
                            <Link href="/login">Sign In</Link>
                        </Button>
                    </div>
                </header>

                {/* Hero Carousel Section */}
                <section className="-mx-4 lg:-mx-6 pt-2">
                    <HeroCarousel slides={carouselSlides} />
                </section>

                <div className="grid lg:grid-cols-3 gap-6 pt-6">
                    {/* Listings Sidebar Section (Takes up 2/3 of space on desktop) */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="flex items-center justify-between">
                            <h2 className="text-xl font-bold tracking-tight">Featured Destinations</h2>
                        </div>

                        {listings.length === 0 ? (
                            <div className="text-center py-20 border border-dashed rounded-lg bg-background">
                                <h2 className="text-xl font-semibold">No active packages currently</h2>
                                <p className="text-muted-foreground mt-2">Check back later for exciting travel deals.</p>
                            </div>
                        ) : (
                            <section className="grid gap-4 sm:grid-cols-2">
                                {listings.map((listing) => (
                                    <div key={listing.id} className="rounded-lg border bg-card text-card-foreground shadow-sm flex flex-col hover:border-primary/50 transition-colors">
                                        <div className="p-4 space-y-2 flex-1 flex flex-col">
                                            <div className="h-40 bg-muted rounded-md mb-3 overflow-hidden flex items-center justify-center relative">
                                                {listing.images?.length > 0 ? (
                                                    <img src={listing.images[0]} alt={listing.title} className="absolute inset-0 w-full h-full object-cover" />
                                                ) : (
                                                    <span className="text-muted-foreground text-xs">No Image Available</span>
                                                )}
                                            </div>
                                            <h3 className="font-semibold text-base line-clamp-1" title={listing.title}>
                                                {listing.title}
                                            </h3>
                                            <p className="text-[10px] font-medium text-primary uppercase tracking-wide">
                                                {listing.business?.businessName}
                                            </p>
                                            <p className="text-xs text-muted-foreground line-clamp-2 mt-1 mb-2 flex-1">
                                                {listing.description}
                                            </p>
                                            <div className="flex items-center justify-between pt-2 mt-auto border-t">
                                                <div className="flex flex-col">
                                                    <span className="font-bold text-sm">${listing.price}</span>
                                                    <span className="text-[10px] text-muted-foreground">{listing.duration} Days</span>
                                                </div>
                                                <Button variant="secondary" size="sm" asChild>
                                                    <Link href={`/p/${listing.id}`}>View Details</Link>
                                                </Button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </section>
                        )}
                    </div>

                    {/* Form Sidebar Section (Takes 1/3 space on desktop) */}
                    <aside className="lg:col-span-1">
                        <div className="sticky top-6">
                            <LeadEnquiryForm />
                        </div>
                    </aside>
                </div>
            </div>
        </main>
    )
}
