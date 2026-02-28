"use client"

import * as React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export function ListingList({ initialListings }: { initialListings: any[] }) {
    if (initialListings.length === 0) {
        return (
            <div className="text-center py-12 rounded-lg border border-dashed mt-6">
                <h3 className="text-lg font-semibold">No packages yet</h3>
                <p className="text-muted-foreground mt-1 mb-4">You haven't created any travel packages.</p>
                <Button asChild>
                    <Link href="/listings/new">Create your first package</Link>
                </Button>
            </div>
        )
    }

    return (
        <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {initialListings.map((listing) => (
                <div key={listing.id} className="rounded-lg border bg-card text-card-foreground shadow-sm flex flex-col">
                    <div className="h-40 bg-muted rounded-t-lg mb-3 flex items-center justify-center text-muted-foreground">
                        {listing.images?.length > 0 ? "Image Preview" : "No Image"}
                    </div>
                    <div className="p-4 pt-0 flex-1 flex flex-col">
                        <h3 className="font-semibold text-base line-clamp-1">{listing.title}</h3>
                        <p className="text-xs text-muted-foreground mt-1">
                            ${listing.price} &bull; {listing.duration} Days
                        </p>
                        <div className="mt-auto pt-4 flex items-center justify-between">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${listing.status === 'APPROVED' ? 'bg-green-100 text-green-700' :
                                    'bg-yellow-100 text-yellow-700'
                                }`}>
                                {listing.status}
                            </span>
                            <div className="space-x-2">
                                <Button variant="outline" size="sm" asChild>
                                    <Link href={`/listings/${listing.id}/edit`}>Edit</Link>
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    )
}
