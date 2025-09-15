import { type NextRequest, NextResponse } from "next/server"

// Mock storage for selected reviews (in production, this would be a database)
const selectedReviews: Set<number> = new Set([7454, 7456]) // Mock some selected reviews

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const property = searchParams.get("property")

    // Fetch all reviews from the main API
    const response = await fetch(`${request.nextUrl.origin}/api/reviews/hostaway?status=published`)
    const data = await response.json()

    if (!data.success) {
      return NextResponse.json({ success: false, error: "Failed to fetch reviews" }, { status: 500 })
    }

    // Filter to only selected reviews and guest-to-host type
    let publicReviews = data.data.filter(
      (review: any) => selectedReviews.has(review.id) && review.type === "guest-to-host",
    )

    // Apply property filter if specified
    if (property && property !== "all") {
      publicReviews = publicReviews.filter((review: any) =>
        review.listingName.toLowerCase().includes(property.toLowerCase()),
      )
    }

    return NextResponse.json({
      success: true,
      data: publicReviews,
      total: publicReviews.length,
    })
  } catch (error) {
    console.error("Error fetching public reviews:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch public reviews" }, { status: 500 })
  }
}
