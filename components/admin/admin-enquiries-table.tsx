"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { format } from "date-fns"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Check, MailOpen, Trash2 } from "lucide-react"

export function AdminEnquiriesTable({ enquiries }: { enquiries: any[] }) {
    const router = useRouter()
    const [loadingId, setLoadingId] = useState<string | null>(null)

    const updateStatus = async (id: string, status: string) => {
        setLoadingId(id)
        try {
            const res = await fetch(`/api/admin/enquiries/${id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ status })
            })
            if (res.ok) {
                router.refresh()
            }
        } catch (e) {
            console.error(e)
        } finally {
            setLoadingId(null)
        }
    }

    const deleteEnquiry = async (id: string) => {
        if (!confirm("Are you sure you want to delete this enquiry?")) return;
        setLoadingId(id)
        try {
            const res = await fetch(`/api/admin/enquiries/${id}`, {
                method: "DELETE"
            })
            if (res.ok) {
                router.refresh()
            }
        } catch (e) {
            console.error(e)
        } finally {
            setLoadingId(null)
        }
    }

    if (enquiries.length === 0) {
        return (
            <div className="border border-dashed rounded-lg p-12 text-center text-muted-foreground">
                No enquiries have been submitted yet.
            </div>
        )
    }

    return (
        <div className="rounded-md border bg-card">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Lead Name</TableHead>
                        <TableHead>Contact Info</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead>Message & Date</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {enquiries.map((eq) => (
                        <TableRow key={eq.id}>
                            <TableCell className="font-medium">{eq.fullName}</TableCell>
                            <TableCell>
                                <div className="text-sm">{eq.phone}</div>
                                {eq.email && <div className="text-xs text-muted-foreground">{eq.email}</div>}
                            </TableCell>
                            <TableCell>
                                <span className="text-xs font-semibold px-2 py-1 bg-muted rounded">
                                    {eq.inquiryType.replace("_", " ")}
                                </span>
                            </TableCell>
                            <TableCell className="max-w-[300px]">
                                <p className="text-sm truncate">{eq.message}</p>
                                <div className="text-xs text-muted-foreground mt-1 flex gap-2">
                                    <span>Added: {format(new Date(eq.createdAt), "MMM d, yyyy")}</span>
                                    {eq.preferredDate && <span>• Prefers: {format(new Date(eq.preferredDate), "MMM d, yyyy")}</span>}
                                </div>
                            </TableCell>
                            <TableCell>
                                <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase 
                                    ${eq.status === 'NEW' ? 'bg-red-100 text-red-700' :
                                        eq.status === 'CONTACTED' ? 'bg-yellow-100 text-yellow-700' :
                                            'bg-green-100 text-green-700'}`}>
                                    {eq.status}
                                </span>
                            </TableCell>
                            <TableCell className="text-right">
                                {eq.status === 'NEW' && (
                                    <Button
                                        size="sm" variant="outline" className="h-7 text-xs px-2 mr-2"
                                        disabled={loadingId === eq.id}
                                        onClick={() => updateStatus(eq.id, 'CONTACTED')}
                                    >
                                        <MailOpen className="h-3 w-3 mr-1" /> Contacted
                                    </Button>
                                )}
                                {eq.status === 'CONTACTED' && (
                                    <Button
                                        size="sm" variant="outline" className="h-7 text-xs px-2 mr-2 border-green-200 text-green-700 hover:bg-green-50"
                                        disabled={loadingId === eq.id}
                                        onClick={() => updateStatus(eq.id, 'CLOSED')}
                                    >
                                        <Check className="h-3 w-3 mr-1" /> Close Loop
                                    </Button>
                                )}
                                <Button
                                    size="icon" variant="ghost" className="h-7 w-7 text-destructive"
                                    disabled={loadingId === eq.id}
                                    onClick={() => deleteEnquiry(eq.id)}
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
