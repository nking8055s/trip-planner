import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import { db } from "@/lib/db"
import { Button } from "@/components/ui/button"
import { AdminCarouselTable } from "@/components/admin/admin-carousel-table"
import { AdminCarouselAddForm } from "@/components/admin/admin-carousel-add-form"

export default async function AdminCarouselPage() {
    const session = await getServerSession(authOptions)

    if (!session || session.user.role !== "ADMIN") {
        redirect("/login")
    }

    const slides = await db.carouselSlide.findMany({
        orderBy: { order: 'asc' }
    })

    return (
        <div className="p-4 md:p-6 w-full max-w-6xl mx-auto space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Homepage Carousel</h1>
                    <p className="text-muted-foreground text-sm mt-1">Manage the dynamic hero slides displayed on the main landing page.</p>
                </div>
                <AdminCarouselAddForm />
            </div>

            <AdminCarouselTable slides={slides} />
        </div>
    )
}
