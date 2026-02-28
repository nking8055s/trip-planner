"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Plus } from "lucide-react"
import { createCarouselSlide } from "@/app/actions/carousel"

export function AdminCarouselAddForm() {
    const router = useRouter()
    const [open, setOpen] = useState(false)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")

    async function onSubmit(formData: FormData) {
        setLoading(true)
        setError("")
        try {
            await createCarouselSlide(formData)
            setOpen(false)
        } catch (err: any) {
            setError(err.message || "Something went wrong")
        } finally {
            setLoading(false)
        }
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button className="gap-2">
                    <Plus className="h-4 w-4" />
                    <span className="sr-only sm:not-sr-only">Add New Slide</span>
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
                <form action={onSubmit}>
                    <DialogHeader>
                        <DialogTitle>Create New Carousel Slide</DialogTitle>
                        <DialogDescription>
                            Add a promotional banner to the homepage. Ensure your images match the recommended dimensions.
                        </DialogDescription>
                    </DialogHeader>

                    {error && <div className="text-sm text-red-500 bg-red-50 p-2 rounded mt-2">{error}</div>}

                    <div className="grid gap-4 py-4">
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="title" className="text-right text-xs">Title *</Label>
                            <Input id="title" name="title" className="col-span-3 h-8 text-sm" required />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="subtitle" className="text-right text-xs">Subtitle</Label>
                            <Input id="subtitle" name="subtitle" className="col-span-3 h-8 text-sm" />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="description" className="text-right text-xs">Description</Label>
                            <Textarea id="description" name="description" className="col-span-3 text-sm min-h-[60px]" />
                        </div>

                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="desktopImageUrl" className="text-right text-xs">Desktop Image *</Label>
                            <div className="col-span-3 space-y-1">
                                <Input id="desktopImageUrl" name="desktopImageUrl" placeholder="https://... (1920x600px)" className="h-8 text-sm" required />
                                <p className="text-[10px] text-muted-foreground">Ideal aspect ratio 16:5</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="mobileImageUrl" className="text-right text-xs">Mobile Image *</Label>
                            <div className="col-span-3 space-y-1">
                                <Input id="mobileImageUrl" name="mobileImageUrl" placeholder="https://... (800x1000px)" className="h-8 text-sm" required />
                                <p className="text-[10px] text-muted-foreground">Ideal aspect ratio 4:5</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="ctaText" className="text-right text-xs">Button Text</Label>
                            <Input id="ctaText" name="ctaText" className="col-span-3 h-8 text-sm" />
                        </div>
                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="ctaLink" className="text-right text-xs">Action URL</Label>
                            <Input id="ctaLink" name="ctaLink" className="col-span-3 h-8 text-sm" placeholder="/packages" />
                        </div>

                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="order" className="text-right text-xs">Display Order</Label>
                            <Input id="order" name="order" type="number" defaultValue="0" className="col-span-3 h-8 text-sm" />
                        </div>

                        <div className="grid grid-cols-4 items-center gap-4">
                            <Label htmlFor="isActive" className="text-right text-xs">Status</Label>
                            <div className="col-span-3 flex items-center space-x-2">
                                <Switch id="isActive" name="isActive" defaultChecked />
                                <Label htmlFor="isActive" className="text-xs text-muted-foreground">Publish immediately</Label>
                            </div>
                        </div>
                    </div>
                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={() => setOpen(false)} disabled={loading}>
                            Cancel
                        </Button>
                        <Button type="submit" disabled={loading}>
                            {loading ? "Saving..." : "Create Slide"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}
