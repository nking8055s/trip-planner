import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import { db } from "@/lib/db"
import { RoomsTable } from "@/components/business/hotel/rooms-table"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

export default async function BusinessRoomsPage({
    params
}: {
    params: { businessId: string }
}) {
    const session = await getServerSession(authOptions)

    if (!session || (session.user.role !== "BUSINESS" && session.user.role !== "ADMIN")) {
        redirect("/login")
    }

    const business = await db.business.findFirst({
        where: {
            id: params.businessId,
            userId: session.user.id,
        }
    })

    if (!business) {
        redirect("/business/dashboard")
    }

    const rooms = await db.room.findMany({
        where: { businessId: business.id },
        orderBy: { createdAt: "desc" }
    })

    return (
        <div className="p-4 md:p-6 w-full">
            <div className="mb-6 flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Rooms & Pricing</h1>
                    <p className="text-muted-foreground text-sm mt-1">Manage your hotel property rooms and base rates.</p>
                </div>
                <Button size="sm" className="gap-2">
                    <Plus className="h-4 w-4" />
                    <span className="sr-only sm:not-sr-only">New Room</span>
                </Button>
            </div>

            <div className="border rounded-lg bg-card text-card-foreground shadow-sm">
                {rooms.length === 0 ? (
                    <div className="p-12 text-center">
                        <h3 className="text-lg font-medium">No rooms created</h3>
                        <p className="text-muted-foreground text-sm mt-1 mb-4">Add your first room type to accept bookings.</p>
                        <Button variant="outline">Create Initial Room</Button>
                    </div>
                ) : (
                    <RoomsTable rooms={rooms} />
                )}
            </div>
        </div>
    )
}
