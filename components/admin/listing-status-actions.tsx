"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"

export function ListingStatusActions({
    listingId,
    currentStatus
}: {
    listingId: string
    currentStatus: string
}) {
    const router = useRouter()
    const [isLoading, setIsLoading] = React.useState(false)

    const handleAction = async (newStatus: string) => {
        setIsLoading(true)
        try {
            const res = await fetch(`/api/admin/listings/${listingId}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ status: newStatus }),
            })
            if (res.ok) {
                router.refresh()
            }
        } catch (e) {
            console.error(e)
        } finally {
            setIsLoading(false)
        }
    }

    if (currentStatus === "PENDING") {
        return (
            <div className="flex gap-2 justify-end">
                <Button
                    size="sm"
                    variant="default"
                    className="h-7 text-xs px-2 bg-green-600 hover:bg-green-700"
                    disabled={isLoading}
                    onClick={() => handleAction("APPROVED")}
                >
                    Approve
                </Button>
            </div>
        )
    }

    if (currentStatus === "APPROVED") {
        return (
            <div className="flex gap-2 justify-end">
                <Button
                    size="sm"
                    variant="outline"
                    className="h-7 text-xs px-2 text-destructive hover:bg-destructive/10 hover:text-destructive"
                    disabled={isLoading}
                    onClick={() => handleAction("PENDING")}
                >
                    Revoke
                </Button>
            </div>
        )
    }

    return null
}
