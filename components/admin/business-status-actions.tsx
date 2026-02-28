"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"

export function BusinessStatusActions({
    businessId,
    currentStatus
}: {
    businessId: string
    currentStatus: string
}) {
    const router = useRouter()
    const [isLoading, setIsLoading] = React.useState(false)

    const handleAction = async (newStatus: string) => {
        setIsLoading(true)
        try {
            const res = await fetch("/api/admin/businesses", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ businessId, status: newStatus }),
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
            <div className="flex gap-2">
                <Button
                    size="sm"
                    variant="default"
                    disabled={isLoading}
                    onClick={() => handleAction("APPROVED")}
                >
                    Approve
                </Button>
                <Button
                    size="sm"
                    variant="destructive"
                    disabled={isLoading}
                    onClick={() => handleAction("BLOCKED")}
                >
                    Block
                </Button>
            </div>
        )
    }

    if (currentStatus === "APPROVED") {
        return (
            <Button
                size="sm"
                variant="outline"
                className="h-7 text-xs px-2 text-destructive hover:bg-destructive/10 hover:text-destructive"
                disabled={isLoading}
                onClick={() => handleAction("BLOCKED")}
            >
                Suspend
            </Button>
        )
    }

    if (currentStatus === "BLOCKED") {
        return (
            <Button
                size="sm"
                variant="outline"
                className="h-7 text-xs px-2 text-green-600 hover:bg-green-50 hover:text-green-700"
                disabled={isLoading}
                onClick={() => handleAction("APPROVED")}
            >
                Restore
            </Button>
        )
    }

    return null
}
