"use server"

import { db } from "@/lib/db"
import { revalidatePath } from "next/cache"
import { z } from "zod"

const enquirySchema = z.object({
    fullName: z.string().min(2, "Name must be at least 2 characters"),
    phone: z.string().min(7, "Please enter a valid phone number"),
    email: z.string().email("Invalid email address").optional().or(z.literal('')),
    inquiryType: z.enum(["HOTEL", "TRAVEL_PACKAGE"]),
    preferredDate: z.date().optional(),
    message: z.string().min(10, "Please provide more details in your message")
})

export async function submitGlobalEnquiry(formData: FormData) {
    try {
        const rawDate = formData.get("preferredDate") as string
        const parsedDate = rawDate ? new Date(rawDate) : undefined

        const data = {
            fullName: formData.get("fullName") as string,
            phone: formData.get("phone") as string,
            email: formData.get("email") as string,
            inquiryType: formData.get("inquiryType") as "HOTEL" | "TRAVEL_PACKAGE",
            preferredDate: parsedDate,
            message: formData.get("message") as string,
        }

        const validData = enquirySchema.parse(data)

        await db.siteEnquiry.create({
            data: validData
        })

        // Revalidate admin page so the new lead shows up immediately
        revalidatePath("/admin/enquiries")

        return { success: true }
    } catch (error) {
        if (error instanceof z.ZodError) {
            return { success: false, error: error.issues[0].message }
        }
        return { success: false, error: "An unexpected error occurred. Please try again." }
    }
}
