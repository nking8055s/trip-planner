"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

export function BookingForm({ listing }: { listing: any }) {
    const router = useRouter()
    const [isLoading, setIsLoading] = React.useState(false)
    const [error, setError] = React.useState("")
    const [peopleCount, setPeopleCount] = React.useState(1)

    const totalAmount = listing.price * peopleCount

    async function onSubmit(event: React.SyntheticEvent) {
        event.preventDefault()
        setIsLoading(true)
        setError("")

        const target = event.target as typeof event.target & {
            travelDate: { value: string }
        }

        try {
            const response = await fetch("/api/bookings", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    listingId: listing.id,
                    businessId: listing.businessId,
                    travelDate: new Date(target.travelDate.value).toISOString(),
                    peopleCount,
                    totalAmount,
                }),
            })

            if (!response.ok) {
                const data = await response.json()
                throw new Error(data.message || "Failed to create booking")
            }

            router.push("/customer/bookings")
            router.refresh()
        } catch (err: any) {
            setError(err.message)
            setIsLoading(false)
        }
    }

    return (
        <div className="grid md:grid-cols-3 gap-6">
            <div className="md:col-span-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Travel Details</CardTitle>
                        <CardDescription>Enter your travel date and group size.</CardDescription>
                    </CardHeader>
                    <form onSubmit={onSubmit}>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="travelDate">Travel Date</Label>
                                    <Input id="travelDate" type="date" required
                                        min={new Date().toISOString().split("T")[0]} />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="peopleCount">Number of Guests</Label>
                                    <Input
                                        id="peopleCount"
                                        type="number"
                                        min="1"
                                        value={peopleCount}
                                        onChange={(e) => setPeopleCount(parseInt(e.target.value) || 1)}
                                        required
                                    />
                                </div>
                            </div>
                            {error && <p className="text-sm font-medium text-destructive">{error}</p>}
                        </CardContent>
                        <CardFooter className="bg-muted/30 pt-4 border-t">
                            <Button type="submit" size="lg" className="w-full" disabled={isLoading}>
                                {isLoading ? "Processing..." : "Confirm Booking"}
                            </Button>
                        </CardFooter>
                    </form>
                </Card>
            </div>

            <div className="space-y-4">
                <Card>
                    <CardHeader className="pb-4">
                        <CardTitle className="text-lg">Price Summary</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">${listing.price} x {peopleCount} guests</span>
                            <span className="font-medium">${(listing.price * peopleCount).toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-base font-bold pt-3 border-t">
                            <span>Total (USD)</span>
                            <span>${totalAmount.toFixed(2)}</span>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
