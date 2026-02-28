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

import { Destination } from "@prisma/client"

interface DestinationsTableProps {
    destinations: Destination[]
}

export function DestinationsTable({ destinations }: DestinationsTableProps) {

    return (
        <div className="w-full overflow-auto">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Destination</TableHead>
                        <TableHead>Country</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {destinations.map((dest) => (
                        <TableRow key={dest.id} className="h-10">
                            <TableCell className="font-medium">{dest.name}</TableCell>
                            <TableCell className="text-muted-foreground">{dest.country}</TableCell>
                            <TableCell>
                                <Badge variant={dest.status === 'ACTIVE' ? 'default' : 'secondary'} className="text-[10px]">
                                    {dest.status}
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
