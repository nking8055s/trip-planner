import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import { db } from "@/lib/db"

export default async function BusinessEnquiriesPage({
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

    const enquiries = await db.enquiry.findMany({
        where: { businessId: business.id },
        orderBy: { createdAt: "desc" },
        include: { listing: { select: { title: true } } }
    })

    return (
        <div className="p-4 md:p-6 w-full max-w-5xl mx-auto">
            <div className="mb-6">
                <h1 className="text-2xl font-bold tracking-tight">Customer Enquiries</h1>
                <p className="text-muted-foreground text-sm mt-1">Messages from potential customers regarding your packages.</p>
            </div>

            {enquiries.length === 0 ? (
                <div className="text-center py-12 border border-dashed rounded-lg bg-muted/10">
                    <p className="text-muted-foreground">No enquiries received yet.</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {enquiries.map((enq) => (
                        <div key={enq.id} className="border rounded-lg p-5 bg-card shadow-sm flex flex-col gap-3">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h3 className="font-semibold text-base">{enq.name}</h3>
                                    <p className="text-xs font-medium text-primary bg-primary/10 inline-block px-2 py-0.5 rounded mt-1">
                                        Req: {enq.listing.title}
                                    </p>
                                </div>
                                <div className="text-right">
                                    <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${enq.status === 'NEW' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'
                                        }`}>
                                        {enq.status}
                                    </span>
                                    <p className="text-xs text-muted-foreground mt-1">{new Date(enq.createdAt).toLocaleDateString()}</p>
                                </div>
                            </div>

                            <div className="text-sm bg-muted/40 p-3 rounded text-muted-foreground whitespace-pre-wrap">
                                {enq.message}
                            </div>

                            <div className="text-xs text-muted-foreground pt-2 border-t flex gap-4">
                                {enq.phone && <span>Phone: <a href={`tel:${enq.phone}`} className="text-primary hover:underline">{enq.phone}</a></span>}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}
