"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Building2, Plane, LayoutDashboard, KeyRound, CalendarDays, Inbox, Map, Package, Settings, Users, LogOut } from "lucide-react"
import { signOut } from "next-auth/react"
import { cn } from "@/lib/utils"

interface SidebarProps {
    businessType: "HOTEL" | "TRAVEL_AGENCY"
    businessId: string
}

export function Sidebar({ businessType, businessId }: SidebarProps) {
    const pathname = usePathname()

    const hotelLinks = [
        { href: `/business/${businessId}/dashboard`, label: "Dashboard", icon: LayoutDashboard },
        { href: `/business/${businessId}/rooms`, label: "Rooms & Pricing", icon: KeyRound },
        { href: `/business/${businessId}/availability`, label: "Availability", icon: CalendarDays },
        { href: `/business/${businessId}/bookings`, label: "Bookings", icon: Users },
        { href: `/business/${businessId}/profile`, label: "Hotel Profile", icon: Settings },
    ]

    const agencyLinks = [
        { href: `/business/${businessId}/dashboard`, label: "Dashboard", icon: LayoutDashboard },
        { href: `/business/${businessId}/destinations`, label: "Destinations", icon: Map },
        { href: `/business/${businessId}/packages`, label: "Packages", icon: Package },
        { href: `/business/${businessId}/bookings`, label: "Bookings", icon: Users },
        { href: `/business/${businessId}/enquiries`, label: "Enquiries", icon: Inbox },
        { href: `/business/${businessId}/profile`, label: "Agency Profile", icon: Settings },
    ]

    const links = businessType === "HOTEL" ? hotelLinks : agencyLinks

    return (
        <div className="flex flex-col h-full min-h-[calc(100vh-100px)]">
            <div className="grid gap-1 px-2">
                {links.map((link) => {
                    const isActive = pathname === link.href
                    return (
                        <Link
                            key={link.href}
                            href={link.href}
                            className={cn(
                                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all hover:bg-muted font-medium",
                                isActive ? "bg-muted text-primary" : "text-muted-foreground"
                            )}
                        >
                            <link.icon className="h-4 w-4" />
                            {link.label}
                        </Link>
                    )
                })}
            </div>
            <div className="mt-auto px-2 pb-4">
                <button
                    onClick={() => signOut({ callbackUrl: '/login' })}
                    className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-all hover:bg-muted hover:text-foreground"
                >
                    <LogOut className="h-4 w-4" />
                    Logout
                </button>
            </div>
        </div>
    )
}
