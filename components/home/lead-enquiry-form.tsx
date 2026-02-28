"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { submitGlobalEnquiry } from "@/app/actions/enquiries"
import { CheckCircle2 } from "lucide-react"

const enquirySchema = z.object({
    fullName: z.string().min(2, "Name must be at least 2 characters"),
    phone: z.string().min(7, "Please enter a valid phone number"),
    email: z.string().email("Invalid email address").optional().or(z.literal('')),
    inquiryType: z.enum(["HOTEL", "TRAVEL_PACKAGE"]),
    preferredDate: z.string().optional(),
    message: z.string().min(10, "Please provide more details in your message")
})

type EnquiryFormValues = z.infer<typeof enquirySchema>

export function LeadEnquiryForm() {
    const [isSubmitted, setIsSubmitted] = useState(false)
    const [submitError, setSubmitError] = useState("")
    const [isLoading, setIsLoading] = useState(false)

    const form = useForm<EnquiryFormValues>({
        resolver: zodResolver(enquirySchema),
        defaultValues: {
            fullName: "",
            phone: "",
            email: "",
            inquiryType: "TRAVEL_PACKAGE",
            preferredDate: "",
            message: "",
        },
    })

    async function onSubmit(data: EnquiryFormValues) {
        setIsLoading(true)
        setSubmitError("")

        try {
            const formData = new FormData()
            Object.entries(data).forEach(([key, value]) => {
                if (value) formData.append(key, value)
            })

            const result = await submitGlobalEnquiry(formData)

            if (result.success) {
                setIsSubmitted(true)
                form.reset()
                // Reset success state after a few seconds
                setTimeout(() => setIsSubmitted(false), 5000)
            } else {
                setSubmitError(result.error || "An error occurred")
            }
        } catch (e) {
            setSubmitError("Failed to submit enquiry. Please try again.")
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="bg-card border rounded-xl overflow-hidden shadow-sm h-full">
            <div className="bg-primary p-6 text-primary-foreground">
                <h3 className="text-xl font-bold tracking-tight">Plan Your Trip</h3>
                <p className="text-sm text-primary-foreground/80 mt-1">
                    Get in touch with an expert to organize your perfect vacation.
                </p>
            </div>

            <div className="p-6">
                {isSubmitted ? (
                    <div className="flex flex-col items-center justify-center py-10 text-center space-y-4">
                        <div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                            <CheckCircle2 className="h-6 w-6" />
                        </div>
                        <h4 className="font-semibold text-lg">Enquiry Received!</h4>
                        <p className="text-sm text-muted-foreground">
                            Thank you for reaching out. One of our agents will contact you shortly to plan your trip.
                        </p>
                        <Button variant="outline" className="mt-4" onClick={() => setIsSubmitted(false)}>
                            Submit Another Request
                        </Button>
                    </div>
                ) : (
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                            {submitError && (
                                <div className="p-3 text-sm bg-destructive/10 text-destructive rounded-md">
                                    {submitError}
                                </div>
                            )}

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <FormField
                                    control={form.control}
                                    name="fullName"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Full Name *</FormLabel>
                                            <FormControl>
                                                <Input placeholder="John Doe" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="phone"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Phone Number *</FormLabel>
                                            <FormControl>
                                                <Input placeholder="+1 (555) 000-0000" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>

                            <FormField
                                control={form.control}
                                name="email"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Email Address</FormLabel>
                                        <FormControl>
                                            <Input placeholder="john@example.com" type="email" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <FormField
                                    control={form.control}
                                    name="inquiryType"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Looking for *</FormLabel>
                                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                <FormControl>
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="Select type" />
                                                    </SelectTrigger>
                                                </FormControl>
                                                <SelectContent>
                                                    <SelectItem value="TRAVEL_PACKAGE">Travel Package</SelectItem>
                                                    <SelectItem value="HOTEL">Hotel Stay</SelectItem>
                                                </SelectContent>
                                            </Select>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="preferredDate"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Preferred Date</FormLabel>
                                            <FormControl>
                                                {/* Fallback to simple date input for robustness */}
                                                <Input type="date" {...field} />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </div>

                            <FormField
                                control={form.control}
                                name="message"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Trip Details *</FormLabel>
                                        <FormControl>
                                            <Textarea
                                                placeholder="Tell us about your dream vacation, passenger count, or special requests..."
                                                className="min-h-[100px]"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
                                {isLoading ? "Submitting..." : "Send Enquiry"}
                            </Button>
                        </form>
                    </Form>
                )}
            </div>
        </div>
    )
}
