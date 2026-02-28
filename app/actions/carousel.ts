"use server"

import { db } from "@/lib/db"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { revalidatePath } from "next/cache"

export async function createCarouselSlide(formData: FormData) {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== "ADMIN") {
        throw new Error("Unauthorized")
    }

    const title = formData.get("title") as string
    const subtitle = formData.get("subtitle") as string
    const description = formData.get("description") as string
    const desktopImageUrl = formData.get("desktopImageUrl") as string
    const mobileImageUrl = formData.get("mobileImageUrl") as string
    const ctaText = formData.get("ctaText") as string
    const ctaLink = formData.get("ctaLink") as string
    const order = parseInt(formData.get("order") as string || "0")
    const isActive = formData.get("isActive") === "true" || formData.get("isActive") === "on"

    if (!title || !desktopImageUrl || !mobileImageUrl) {
        throw new Error("Missing required fields")
    }

    await db.carouselSlide.create({
        data: {
            title,
            subtitle,
            description,
            desktopImageUrl,
            mobileImageUrl,
            ctaText,
            ctaLink,
            order,
            isActive
        }
    })

    revalidatePath("/admin/carousel")
    revalidatePath("/")
}

export async function deleteCarouselSlide(id: string) {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== "ADMIN") {
        throw new Error("Unauthorized")
    }

    await db.carouselSlide.delete({
        where: { id }
    })

    revalidatePath("/admin/carousel")
    revalidatePath("/")
}

export async function toggleCarouselSlide(id: string, isActive: boolean) {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== "ADMIN") {
        throw new Error("Unauthorized")
    }

    await db.carouselSlide.update({
        where: { id },
        data: { isActive }
    })

    revalidatePath("/admin/carousel")
    revalidatePath("/")
}

export async function updateCarouselOrder(id: string, order: number) {
    const session = await getServerSession(authOptions)
    if (!session || session.user.role !== "ADMIN") {
        throw new Error("Unauthorized")
    }

    await db.carouselSlide.update({
        where: { id },
        data: { order }
    })

    revalidatePath("/admin/carousel")
    revalidatePath("/")
}
