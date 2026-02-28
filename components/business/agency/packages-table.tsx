"use client"

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MoreHorizontal } from "lucide-react"

import { Package as PackageModel, Destination } from "@prisma/client"

interface PackagesTableProps {
    packages: (PackageModel & { destination: Destination })[]
}

export function PackagesTable({ packages }: PackagesTableProps) {

    return (
        <div className="w-full overflow-auto">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Package</TableHead>
                        <TableHead>Destination</TableHead>
                        <TableHead>Duration</TableHead>
                        <TableHead>Price</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {packages.map((pkg) => (
                        <TableRow key={pkg.id} className="h-10">
                            <TableCell className="font-medium">{pkg.name}</TableCell>
                            <TableCell className="text-muted-foreground">{pkg.destination.name}, {pkg.destination.country}</TableCell>
                            <TableCell>{pkg.duration} Days</TableCell>
                            <TableCell>${pkg.price}</TableCell>
                            <TableCell>
                                <Badge variant={pkg.status === 'ACTIVE' ? 'default' : 'secondary'} className="text-[10px]">
                                    {pkg.status}
                                </Badge>
                            </TableCell>
                            <TableCell className="text-right">
                                <Button variant="ghost" size="icon" className="h-8 w-8">
                                    <MoreHorizontal className="h-4 w-4" />
                                </Button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    )
}
