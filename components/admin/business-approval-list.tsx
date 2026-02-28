"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"

export function BusinessApprovalList({ initialBusinesses }: { initialBusinesses: any[] }) {
    const router = useRouter()
    const [businesses, setBusinesses] = React.useState(initialBusinesses)
    const [loadingId, setLoadingId] = React.useState<string | null>(null)

    const handleStatusChange = async (id: string, newStatus: "APPROVED" | "BLOCKED" | "PENDING") => {
        setLoadingId(id)
        try {
            const res = await fetch("/api/admin/businesses", {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ businessId: id, status: newStatus }),
            })

            if (res.ok) {
                setBusinesses(businesses.map(b => b.id === id ? { ...b, status: newStatus } : b))
                router.refresh()
            }
        } catch (e) {
            console.error(e)
        } finally {
            setLoadingId(null)
        }
    }

    if (businesses.length === 0) {
        return <p className="text-muted-foreground mt-4">No businesses registered yet.</p>
    }

    return (
        <div className="mt-6 rounded-md border text-sm max-w-4xl">
            <div className="grid grid-cols-5 bg-muted/50 p-3 font-semibold text-muted-foreground w-full border-b">
                <div className="col-span-1">Business Name</div>
                <div className="col-span-1">Owner Email</div>
                <div className="col-span-1">Phone</div>
                <div className="col-span-1">Status</div>
                <div className="col-span-1 text-right">Actions</div>
            </div>
            <div className="divide-y">
                {businesses.map((business) => (
                    <div key={business.id} className="grid grid-cols-5 p-3 items-center hover:bg-muted/10">
                        <div className="col-span-1 font-medium">{business.businessName}</div>
                        <div className="col-span-1 text-muted-foreground">{business.user?.email}</div>
                        <div className="col-span-1 text-muted-foreground">{business.phone || "N/A"}</div>
                        <div className="col-span-1 flex items-center">
                            <span className={`px-2 py-1 rounded inline-flex text-xs font-semibold ${business.status === 'APPROVED' ? 'bg-green-100 text-green-700' :
                                    business.status === 'PENDING' ? 'bg-yellow-100 text-yellow-700' :
                                        'bg-red-100 text-red-700'
                                }`}>
                                {business.status}
                            </span>
                        </div>
                        <div className="col-span-1 space-x-2 text-right">
                            {business.status !== "APPROVED" && (
                                <Button
                                    size="sm"
                                    variant="outline"
                                    disabled={loadingId === business.id}
                                    onClick={() => handleStatusChange(business.id, "APPROVED")}
                                    className="bg-green-50 text-green-700 hover:bg-green-100 border-green-200"
                                >
                                    Approve
                                </Button>
                            )}
                            {business.status !== "BLOCKED" && (
                                <Button
                                    size="sm"
                                    variant="outline"
                                    disabled={loadingId === business.id}
                                    onClick={() => handleStatusChange(business.id, "BLOCKED")}
                                    className="text-red-700 hover:text-red-800 border-red-200"
                                >
                                    Block
                                </Button>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
