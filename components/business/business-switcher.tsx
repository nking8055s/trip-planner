"use client"

import * as React from "react"
import { Check, ChevronsUpDown, Building2, Plane } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useRouter } from "next/navigation"

type Business = {
    id: string
    businessName: string
    businessType: "HOTEL" | "TRAVEL_AGENCY"
}

export function BusinessSwitcher({ businesses, currentBusiness }: { businesses: Business[], currentBusiness: Business }) {
    const router = useRouter()

    const getIcon = (type: string) => {
        return type === "HOTEL" ? <Building2 className="h-4 w-4 mr-2" /> : <Plane className="h-4 w-4 mr-2" />
    }

    const getTypeLabel = (type: string) => {
        return type === "HOTEL" ? "Hotel" : "Agency"
    }

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button
                    variant="outline"
                    role="combobox"
                    className="w-full justify-between px-3 text-sm"
                >
                    <div className="flex items-center truncate">
                        {getIcon(currentBusiness.businessType)}
                        <span className="truncate">{currentBusiness.businessName}</span>
                    </div>
                    <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="start">
                <div className="px-2 py-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Your Businesses
                </div>
                {businesses.map((business) => (
                    <DropdownMenuItem
                        key={business.id}
                        onSelect={() => router.push(`/business/${business.id}/dashboard`)}
                        className="flex flex-col items-start gap-1 p-2 cursor-pointer"
                    >
                        <div className="flex items-center w-full">
                            {getIcon(business.businessType)}
                            <span className={cn("truncate font-medium flex-1", currentBusiness.id === business.id && "font-bold text-primary")}>
                                {business.businessName}
                            </span>
                            {currentBusiness.id === business.id && (
                                <Check className="h-4 w-4 ml-2 opacity-100" />
                            )}
                        </div>
                        <span className="text-[10px] text-muted-foreground bg-muted px-1.5 py-0.5 rounded ml-6">
                            [{getTypeLabel(business.businessType)}]
                        </span>
                    </DropdownMenuItem>
                ))}
                <DropdownMenuSeparator />
                <DropdownMenuItem
                    onSelect={() => router.push('/business/new')}
                    className="py-2 cursor-pointer"
                >
                    <span className="font-medium text-primary ml-6 text-sm">Create New Business</span>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
