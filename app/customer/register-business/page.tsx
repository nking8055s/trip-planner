import { RegisterBusinessForm } from "@/components/forms/register-business-form"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"

export default async function RegisterBusinessPage() {
    const session = await getServerSession(authOptions)

    if (!session) {
        redirect("/login")
    }

    if (session.user.role === "ADMIN") {
        redirect("/admin/users")
    }

    return (
        <div className="min-h-screen bg-muted/40 p-4 lg:p-8">
            <div className="max-w-4xl mx-auto mb-8">
                <h1 className="text-3xl font-bold tracking-tight">Become a Partner</h1>
                <p className="text-muted-foreground mt-2">
                    Join our marketplace to list your travel packages and reach thousands of customers.
                </p>
            </div>
            <RegisterBusinessForm />
        </div>
    )
}
