import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import { db } from "@/lib/db"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

export default async function BusinessProfilePage({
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
            userId: session.user.id
        }
    })

    if (!business) {
        redirect("/business/dashboard")
    }

    return (
        <div className="p-4 md:p-6 max-w-4xl">
            <div className="mb-6">
                <h1 className="text-2xl font-bold tracking-tight">Business Profile</h1>
                <p className="text-muted-foreground text-sm mt-1">Manage your business details and public profile.</p>
            </div>

            <Card>
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <div>
                            <CardTitle>{business.businessName}</CardTitle>
                            <CardDescription>Created on {business.createdAt.toLocaleDateString()}</CardDescription>
                        </div>
                        <Badge variant={business.status === 'APPROVED' ? 'default' : 'secondary'}>
                            {business.status}
                        </Badge>
                    </div>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1">
                            <p className="text-sm font-medium text-muted-foreground">Business Type</p>
                            <p className="text-sm font-semibold">{business.businessType === 'HOTEL' ? 'Hotel Property' : 'Travel Agency'}</p>
                        </div>
                        <div className="space-y-1">
                            <p className="text-sm font-medium text-muted-foreground">Phone Number</p>
                            <p className="text-sm font-semibold">{business.phone || 'Not provided'}</p>
                        </div>
                    </div>
                    <div className="pt-4 flex gap-3">
                        <Button variant="outline" size="sm">Edit Details</Button>
                        <Button variant="outline" size="sm" className="text-destructive">Delete Business</Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
