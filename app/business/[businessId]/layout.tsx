import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import { db } from "@/lib/db"
import { Sidebar } from "@/components/business/sidebar"
import { BusinessSwitcher } from "@/components/business/business-switcher"

export default async function BusinessLayout({
    children,
    params,
}: {
    children: React.ReactNode
    params: { businessId: string }
}) {
    const session = await getServerSession(authOptions)

    if (!session || session.user.role !== "BUSINESS") {
        redirect("/login")
    }

    // Fetch all businesses owned by this user
    const businesses = await db.business.findMany({
        where: { userId: session.user.id }
    })

    // Ensure they have access to requested business
    const currentBusiness = businesses.find(b => b.id === params.businessId)

    if (!currentBusiness) {
        if (businesses.length > 0) {
            redirect(`/business/${businesses[0].id}/dashboard`)
        } else {
            redirect("/login")
        }
    }

    return (
        <div className="flex min-h-screen flex-col md:flex-row bg-muted/40 text-sm">
            <aside className="fixed inset-y-0 left-0 z-10 hidden w-64 flex-col border-r bg-background sm:flex">
                <div className="flex h-14 items-center border-b px-4 lg:h-[60px]">
                    <BusinessSwitcher businesses={businesses} currentBusiness={currentBusiness} />
                </div>
                <nav className="flex-1 overflow-auto py-4">
                    <Sidebar businessType={currentBusiness.businessType} businessId={currentBusiness.id} />
                </nav>
            </aside>

            {/* Mobile Nav would go here, omitting for breivity of structural layout, but standard Sheet pattern */}
            <div className="flex flex-col sm:gap-4 sm:py-4 sm:pl-64 h-full flex-1 w-full">
                {currentBusiness.status !== "APPROVED" ? (
                    <div className="flex flex-col items-center justify-center h-full p-6 text-center">
                        <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 rounded-lg p-8 max-w-md w-full shadow-sm">
                            <h2 className="text-xl font-bold mb-2">Awaiting Approval</h2>
                            <p className="text-sm opacity-90">
                                Your business profile <b>{currentBusiness.businessName}</b> is currently under review by an administrator. You will regain access to this dashboard once approved.
                            </p>
                        </div>
                    </div>
                ) : (
                    <main className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8 w-full">
                        {children}
                    </main>
                )}
            </div>
        </div>
    )
}
