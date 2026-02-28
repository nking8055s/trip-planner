"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { useSession } from "next-auth/react"

export function RegisterBusinessForm() {
    const router = useRouter()
    const { update } = useSession()
    const [isLoading, setIsLoading] = React.useState(false)
    const [error, setError] = React.useState("")

    async function onSubmit(event: React.SyntheticEvent) {
        event.preventDefault()
        setIsLoading(true)
        setError("")

        const target = event.target as typeof event.target & {
            businessName: { value: string }
            phone: { value: string }
        }

        try {
            const response = await fetch("/api/business/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    businessName: target.businessName.value,
                    phone: target.phone.value,
                }),
            })

            if (!response.ok) {
                const data = await response.json()
                throw new Error(data.message || "Failed to register business")
            }

            // Update the session to reflect new role (might require relogin in some setups, but we try update first)
            await update()

            router.push("/dashboard")
            router.refresh()
        } catch (err: any) {
            setError(err.message)
            setIsLoading(false)
        }
    }

    return (
        <Card className="max-w-[500px] w-full mx-auto mt-10">
            <CardHeader>
                <CardTitle>Register Your Business</CardTitle>
                <CardDescription>
                    Apply to become a travel vendor. Your account will require administrator approval before you can publish listings.
                </CardDescription>
            </CardHeader>
            <form onSubmit={onSubmit}>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="businessName">Business Name</Label>
                        <Input id="businessName" type="text" placeholder="Acme Travel Co." required />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input id="phone" type="tel" placeholder="+1 (555) 000-0000" required />
                    </div>
                    {error && <p className="text-sm font-medium text-destructive">{error}</p>}
                </CardContent>
                <CardFooter>
                    <Button type="submit" className="w-full" disabled={isLoading}>
                        {isLoading ? "Submitting..." : "Submit Registration"}
                    </Button>
                </CardFooter>
            </form>
        </Card>
    )
}
