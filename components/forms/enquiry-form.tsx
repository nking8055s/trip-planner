"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function EnquiryForm({ listingId, businessId }: { listingId: string, businessId: string }) {
    const [isLoading, setIsLoading] = React.useState(false)
    const [status, setStatus] = React.useState<"idle" | "success" | "error">("idle")

    async function onSubmit(event: React.SyntheticEvent) {
        event.preventDefault()
        setIsLoading(true)
        setStatus("idle")

        const target = event.target as typeof event.target & {
            name: { value: string }
            phone: { value: string }
            message: { value: string }
        }

        try {
            const response = await fetch("/api/enquiries", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    listingId,
                    businessId,
                    name: target.name.value,
                    phone: target.phone.value,
                    message: target.message.value,
                }),
            })

            if (!response.ok) throw new Error()

            setStatus("success")
            const form = event.target as HTMLFormElement;
            form.reset()
        } catch (err: any) {
            setStatus("error")
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="space-y-4 border rounded-lg p-4 bg-muted/20">
            <div>
                <h3 className="font-semibold text-sm">Send an Enquiry</h3>
                <p className="text-xs text-muted-foreground">Have questions? Ask the travel agent directly.</p>
            </div>

            {status === "success" ? (
                <div className="bg-green-50 text-green-700 p-3 rounded-md text-sm border border-green-200">
                    Message sent successfully!
                </div>
            ) : (
                <form onSubmit={onSubmit} className="space-y-3">
                    <div className="space-y-1">
                        <Label htmlFor="name" className="text-xs">Your Name</Label>
                        <Input id="name" type="text" placeholder="Jane Doe" required className="h-8 text-xs" />
                    </div>
                    <div className="space-y-1">
                        <Label htmlFor="phone" className="text-xs">Phone</Label>
                        <Input id="phone" type="tel" placeholder="+1 (555) 000-0000" className="h-8 text-xs" />
                    </div>
                    <div className="space-y-1">
                        <Label htmlFor="message" className="text-xs">Message</Label>
                        <textarea
                            id="message"
                            required
                            placeholder="I'd like to know more about..."
                            className="flex min-h-[60px] w-full rounded-md border border-input bg-background px-3 py-2 text-xs shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                        ></textarea>
                    </div>
                    {status === "error" && <p className="text-xs text-destructive">Failed to send message.</p>}
                    <Button type="submit" variant="secondary" className="w-full h-8 text-xs" disabled={isLoading}>
                        {isLoading ? "Sending..." : "Send Message"}
                    </Button>
                </form>
            )}
        </div>
    )
}
