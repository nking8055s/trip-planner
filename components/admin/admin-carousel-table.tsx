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
import { ArrowUpDown, Pencil, Trash2, Power, PowerOff, Check } from "lucide-react"
import { useState } from "react"
import { deleteCarouselSlide, toggleCarouselSlide, updateCarouselOrder } from "@/app/actions/carousel"
import { Input } from "@/components/ui/input"

export function AdminCarouselTable({ slides }: { slides: any[] }) {
    const [loadingId, setLoadingId] = useState<string | null>(null)

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to delete this slide?")) return
        setLoadingId(id)
        try {
            await deleteCarouselSlide(id)
        } finally {
            setLoadingId(null)
        }
    }

    const handleToggle = async (id: string, currentStatus: boolean) => {
        setLoadingId(id)
        try {
            await toggleCarouselSlide(id, !currentStatus)
        } finally {
            setLoadingId(null)
        }
    }

    const handleUpdateOrder = async (id: string, newOrder: number) => {
        setLoadingId(id)
        try {
            await updateCarouselOrder(id, newOrder)
        } catch (error) {
            console.error(error)
        } finally {
            setLoadingId(null)
        }
    }
    if (slides.length === 0) {
        return (
            <div className="border border-dashed rounded-lg p-12 text-center">
                <p className="text-muted-foreground text-sm">No carousel slides have been created yet.</p>
            </div>
        )
    }

    return (
        <div className="rounded-md border bg-card">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className="w-[80px]">Order</TableHead>
                        <TableHead>Preview</TableHead>
                        <TableHead>Title & Copy</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {slides.map((slide) => (
                        <TableRow key={slide.id}>
                            <TableCell className="font-medium text-center">
                                <form
                                    className="flex items-center gap-1"
                                    onSubmit={(e) => {
                                        e.preventDefault()
                                        const formData = new FormData(e.currentTarget)
                                        const newOrder = parseInt(formData.get("order") as string)
                                        if (!isNaN(newOrder) && newOrder !== slide.order) {
                                            handleUpdateOrder(slide.id, newOrder)
                                        }
                                    }}
                                >
                                    <Input
                                        name="order"
                                        type="number"
                                        defaultValue={slide.order}
                                        className="w-16 h-8 text-center px-2"
                                        disabled={loadingId === slide.id}
                                    />
                                    <Button
                                        type="submit"
                                        size="icon"
                                        variant="ghost"
                                        className="h-8 w-8 text-muted-foreground hover:text-primary"
                                        disabled={loadingId === slide.id}
                                    >
                                        <Check className="h-4 w-4" />
                                    </Button>
                                </form>
                            </TableCell>
                            <TableCell>
                                <div className="h-12 w-20 rounded overflow-hidden bg-muted">
                                    <img src={slide.desktopImageUrl} alt="Slide preview" className="object-cover w-full h-full" />
                                </div>
                            </TableCell>
                            <TableCell>
                                <div className="font-medium text-sm">{slide.title}</div>
                                {slide.subtitle && <div className="text-xs text-muted-foreground">{slide.subtitle}</div>}
                            </TableCell>
                            <TableCell>
                                <Badge variant={slide.isActive ? "default" : "secondary"} className="text-[10px]">
                                    {slide.isActive ? "ACTIVE" : "INACTIVE"}
                                </Badge>
                            </TableCell>
                            <TableCell className="text-right space-x-2">
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className={`h-8 w-8 ${slide.isActive ? 'text-amber-500 hover:text-amber-600 hover:bg-amber-50' : 'text-green-600 hover:text-green-700 hover:bg-green-50'}`}
                                    disabled={loadingId === slide.id}
                                    onClick={() => handleToggle(slide.id, slide.isActive)}
                                    title={slide.isActive ? "Deactivate Slide" : "Activate Slide"}
                                >
                                    {slide.isActive ? <PowerOff className="h-4 w-4" /> : <Power className="h-4 w-4" />}
                                </Button>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                                    disabled={loadingId === slide.id}
                                    onClick={() => handleDelete(slide.id)}
                                >
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    )
}
