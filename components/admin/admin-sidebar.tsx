"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
    Building2,
    LayoutDashboard,
    Map,
    Tags,
    Users,
    Settings,
    Menu,
    Image as ImageIcon,
    Inbox
} from "lucide-react"

const sidebarNavItems = [
    {
        title: "Dashboard",
        href: "/admin/dashboard",
        icon: LayoutDashboard,
    },
    {
        title: "Businesses",
        href: "/admin/businesses",
        icon: Building2,
    },
    {
        title: "Listings",
        href: "/admin/listings",
        icon: Map,
    },
    {
        title: "Bookings",
        href: "/admin/bookings",
        icon: Tags,
    },
    {
        title: "Users",
        href: "/admin/users",
        icon: Users,
    },
    {
        title: "Carousel",
        href: "/admin/carousel",
        icon: ImageIcon,
    },
    {
        title: "Enquiries",
        href: "/admin/enquiries",
        icon: Inbox,
    },
    {
        title: "Settings",
        href: "/admin/settings",
        icon: Settings,
    },
]

export function AdminSidebar() {
    const pathname = usePathname()

    return (
        <nav className="grid items-start gap-1 p-3">
            {sidebarNavItems.map((item, index) => {
                const Icon = item.icon
                const isActive = pathname === item.href || pathname.startsWith(item.href + "/")
                return (
                    <Link
                        key={index}
                        href={item.href}
                        className={cn(
                            "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                            isActive
                                ? "bg-primary text-primary-foreground"
                                : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        )}
                    >
                        <Icon className="h-4 w-4" />
                        {item.title}
                    </Link>
                )
            })}
        </nav>
    )
}
