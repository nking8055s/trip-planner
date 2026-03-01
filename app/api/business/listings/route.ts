export const dynamic = "force-dynamic";
import { db } from "@/lib/db"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { NextResponse } from "next/server"

export async function GET(req: Request) {
    try {
        const session = await getServerSession(authOptions)
        if (!session || (session.user.role !== "BUSINESS" && session.user.role !== "ADMIN")) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
        }

        const business = await db.business.findFirst({
            where: { userId: session.user.id }
        })

        if (!business) {
            return NextResponse.json({ message: "Business profile not found" }, { status: 404 })
        }

        const { searchParams } = new URL(req.url)
        const listingId = searchParams.get("id")

        if (listingId) {
            const listing = await db.listing.findUnique({
                where: { id: listingId, businessId: business.id }
            })
            return NextResponse.json({ listing })
        }

        const listings = await db.listing.findMany({
            where: { businessId: business.id },
            orderBy: { createdAt: "desc" }
        })

        return NextResponse.json({ listings })
    } catch (error) {
        return NextResponse.json({ message: "Failed to fetch listings" }, { status: 500 })
    }
}

export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions)
        if (!session || (session.user.role !== "BUSINESS" && session.user.role !== "ADMIN")) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
        }

        const business = await db.business.findFirst({
            where: { userId: session.user.id }
        })

        if (!business) {
            return NextResponse.json({ message: "Business profile not found" }, { status: 404 })
        }

        if (business.status !== "APPROVED") {
            return NextResponse.json({ message: "Your business must be approved by an Admin to create listings." }, { status: 403 })
        }

        const { title, description, price, duration, images } = await req.json()

        if (!title || !description || !price || !duration) {
            return NextResponse.json({ message: "Missing required fields" }, { status: 400 })
        }

        const listing = await db.listing.create({
            data: {
                businessId: business.id,
                title,
                description,
                price: parseFloat(price.toString()),
                duration: parseInt(duration.toString()),
                images: images || [],
                status: "PENDING" // Requires admin approval for the listing itself
            }
        })

        return NextResponse.json({ listing }, { status: 201 })
    } catch (error) {
        return NextResponse.json({ message: "Failed to create listing" }, { status: 500 })
    }
}
