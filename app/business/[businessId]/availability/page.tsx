import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import { db } from "@/lib/db"
import { Badge } from "@/components/ui/badge"

export default async function BusinessAvailabilityPage({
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

    // Include rooms to show their availabilities
    const rooms = await db.room.findMany({
        where: { businessId: business.id },
        include: {
            availabilities: {
                orderBy: { date: 'asc' },
                take: 10 // Mock taking next 10 days
            }
        }
    })

    return (
        <div className="p-4 md:p-6 w-full">
            <div className="mb-6 flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Availability Calendar</h1>
                    <p className="text-muted-foreground text-sm mt-1">Block dates or override pricing for specific seasons.</p>
                </div>
            </div>

            <div className="space-y-4">
                {rooms.length === 0 ? (
                    <div className="border border-dashed rounded-lg p-12 text-center text-muted-foreground">
                        You need to create rooms before managing availability.
                    </div>
                ) : (
                    rooms.map((room: any) => (
                        <div key={room.id} className="border rounded-lg p-4 bg-card flex flex-col gap-3">
                            <div className="flex justify-between items-center border-b pb-2">
                                <h3 className="font-semibold">{room.name}</h3>
                                <Badge variant="outline">{room.type}</Badge>
                            </div>

                            {room.availabilities.length === 0 ? (
                                <div className="text-sm text-muted-foreground py-2">
                                    No custom overrides. Room defaults to <b>${room.price}/nt</b> and is <Badge variant="default" className="text-[10px] ml-1">AVAILABLE</Badge> across all dates.
                                </div>
                            ) : (
                                <div className="flex flex-wrap gap-2">
                                    {room.availabilities.map((av: any) => (
                                        <div key={av.id} className="text-xs border rounded p-2 flex gap-2 items-center">
                                            <span>{av.date.toLocaleDateString()}</span>
                                            <span>${av.price}</span>
                                            <Badge variant={av.status === 'AVAILABLE' ? 'default' : 'secondary'} className="text-[10px]">
                                                {av.status}
                                            </Badge>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))
                )}
            </div>
        </div>
    )
}
