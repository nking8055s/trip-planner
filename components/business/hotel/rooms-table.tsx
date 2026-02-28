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

import { Room } from "@prisma/client"

interface RoomsTableProps {
    rooms: Room[]
}

export function RoomsTable({ rooms }: RoomsTableProps) {

    return (
        <div className="w-full overflow-auto">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Room Name</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Price</TableHead>
                        <TableHead className="text-center">Capacity</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {rooms.map((room) => (
                        <TableRow key={room.id} className="h-10">
                            <TableCell className="font-medium">{room.name}</TableCell>
                            <TableCell className="text-muted-foreground">{room.type}</TableCell>
                            <TableCell>${room.price}/nt</TableCell>
                            <TableCell className="text-center">{room.capacity} Pax</TableCell>
                            <TableCell>
                                <Badge variant={
                                    room.status === 'AVAILABLE' ? 'default' :
                                        room.status === 'BOOKED' ? 'secondary' : 'destructive'
                                } className="text-[10px]">
                                    {room.status}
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
