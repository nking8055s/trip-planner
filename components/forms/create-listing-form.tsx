"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

export function CreateListingForm() {
    const router = useRouter()
    const [isLoading, setIsLoading] = React.useState(false)
    const [error, setError] = React.useState("")

    async function onSubmit(event: React.SyntheticEvent) {
        event.preventDefault()
        setIsLoading(true)
        setError("")

        const target = event.target as typeof event.target & {
            title: { value: string }
            description: { value: string }
            price: { value: string }
            duration: { value: string }
        }

        try {
            const response = await fetch("/api/business/listings", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    title: target.title.value,
                    description: target.description.value,
                    price: target.price.value,
                    duration: target.duration.value,
                    images: [], // Placeholder for image upload
                }),
            })

            if (!response.ok) {
                const data = await response.json()
                throw new Error(data.message || "Failed to create listing")
            }

            router.push("/business/listings") // redirect to business listings
            router.refresh()
        } catch (err: any) {
            setError(err.message)
            setIsLoading(false)
        }
    }

    return (
        <Card className="max-w-[700px] w-full">
            <CardHeader>
                <CardTitle>Create New Package</CardTitle>
                <CardDescription>
                    Provide details about the travel package you are offering. It will require administrator approval before going live.
                </CardDescription>
            </CardHeader>
            <form onSubmit={onSubmit}>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="title">Package Title</Label>
                        <Input id="title" type="text" placeholder="e.g. 7 Days in Bali" required />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="description">Description</Label>
                        {/* simple textarea replacement for now to stick to clean HTML + Tailwind */}
                        <textarea
                            id="description"
                            className="flex min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                            placeholder="Describe the travel package in detail..."
                            required
                        ></textarea>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="price">Price (USD)</Label>
                            <Input id="price" type="number" step="0.01" min="0" placeholder="999.00" required />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="duration">Duration (Days)</Label>
                            <Input id="duration" type="number" min="1" placeholder="7" required />
                        </div>
                    </div>
                    {error && <p className="text-sm font-medium text-destructive">{error}</p>}
                </CardContent>
                <CardFooter className="flex justify-end space-x-2">
                    <Button type="button" variant="outline" onClick={() => router.back()}>Cancel</Button>
                    <Button type="submit" disabled={isLoading}>
                        {isLoading ? "Saving..." : "Create Listing"}
                    </Button>
                </CardFooter>
            </form>
        </Card>
    )
}
