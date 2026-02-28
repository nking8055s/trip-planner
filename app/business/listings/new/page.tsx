import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import { CreateListingForm } from "@/components/forms/create-listing-form"

export default async function NewListingPage() {
    const session = await getServerSession(authOptions)

    if (!session || (session.user.role !== "BUSINESS" && session.user.role !== "ADMIN")) {
        redirect("/login")
    }

    // Ideally we should also verify business status is APPROVED here,
    // but the API will block submission anyway. We can add a simple server-side check.

    return (
        <div className="p-6">
            <div className="mb-6">
                <h1 className="text-2xl font-bold tracking-tight">Add Listing</h1>
                <p className="text-muted-foreground">Create a new travel package for customers to book.</p>
            </div>

            <CreateListingForm />
        </div>
    )
}
