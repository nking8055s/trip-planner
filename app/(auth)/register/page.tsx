import { RegisterForm } from "@/components/forms/register-form"
import Link from "next/link"

export default function RegisterPage() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-muted/40 p-4">
            <Link href="/" className="absolute top-8 left-8 text-sm font-medium hover:underline text-muted-foreground">
                &larr; Back to home
            </Link>
            <div className="mb-8 text-center space-y-2">
                <h1 className="text-3xl font-bold tracking-tight">TravelBooker</h1>
                <p className="text-muted-foreground">Join as a Customer to book travel packages</p>
            </div>
            <RegisterForm />
        </div>
    )
}
