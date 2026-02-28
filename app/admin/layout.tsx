import { AdminSidebar } from "@/components/admin/admin-sidebar"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { Menu, LogOut, Shield } from "lucide-react"
import Link from "next/link"

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="flex min-h-screen bg-muted/20">
            {/* Desktop Sidebar (hidden on mobile) */}
            <aside className="hidden border-r bg-card w-64 md:flex md:flex-col">
                <div className="flex h-14 items-center border-b px-4">
                    <Link href="/admin/dashboard" className="flex items-center gap-2 font-bold tracking-tight text-primary">
                        <Shield className="h-5 w-5" />
                        <span>Admin Center</span>
                    </Link>
                </div>
                <div className="flex-1 overflow-y-auto py-2">
                    <AdminSidebar />
                </div>
                <div className="p-4 border-t">
                    <Button variant="ghost" className="w-full justify-start text-muted-foreground gap-2" asChild>
                        <Link href="/api/auth/signout">
                            <LogOut className="h-4 w-4" />
                            Sign Out
                        </Link>
                    </Button>
                </div>
            </aside>

            {/* Main Content wrapper */}
            <div className="flex flex-1 flex-col overflow-hidden">
                {/* Topbar */}
                <header className="flex h-14 items-center gap-4 border-b bg-card px-4 md:px-6">
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button variant="outline" size="icon" className="shrink-0 md:hidden h-8 w-8">
                                <Menu className="h-4 w-4" />
                                <span className="sr-only">Toggle navigation menu</span>
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="left" className="flex flex-col w-64 p-0">
                            <div className="flex h-14 items-center border-b px-4">
                                <span className="font-bold tracking-tight text-primary flex items-center gap-2">
                                    <Shield className="h-5 w-5" />
                                    Admin Center
                                </span>
                            </div>
                            <div className="flex-1 overflow-y-auto py-2">
                                <AdminSidebar />
                            </div>
                        </SheetContent>
                    </Sheet>
                    <div className="w-full flex-1">
                        {/* Can add global search bar here later */}
                    </div>
                    {/* Top right profile / actions */}
                    <div className="flex items-center gap-2">
                        <div className="h-8 w-8 rounded-full border border-primary/20 bg-primary/10 flex items-center justify-center text-primary font-bold text-xs uppercase">
                            AD
                        </div>
                    </div>
                </header>

                {/* Main scrollable content area */}
                <main className="flex-1 overflow-auto p-4 md:p-6 lg:p-8">
                    <div className="mx-auto max-w-7xl">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    )
}
