import { type NextRequest, NextResponse } from "next/server"

// Mock review data based on the Hostaway API structure
const mockReviewData = {
  status: "success",
  result: [
    {
      id: 7453,
      type: "host-to-guest",
      status: "published",
      rating: null,
      publicReview: "Shane and family are wonderful! Would definitely host again :)",
      reviewCategory: [
        { category: "cleanliness", rating: 10 },
        { category: "communication", rating: 10 },
        { category: "respect_house_rules", rating: 10 },
      ],
      submittedAt: "2020-08-21 22:45:14",
      guestName: "Shane Finkelstein",
      listingName: "2B N1 A - 29 Shoreditch Heights",
    },
    {
      id: 7454,
      type: "guest-to-host",
      status: "published",
      rating: 9,
      publicReview:
        "Amazing stay! The apartment was spotless and the location was perfect. Host was very responsive and helpful throughout our stay.",
      reviewCategory: [
        { category: "cleanliness", rating: 10 },
        { category: "communication", rating: 9 },
        { category: "location", rating: 10 },
        { category: "value", rating: 8 },
      ],
      submittedAt: "2023-09-15 14:30:22",
      guestName: "Maria Rodriguez",
      listingName: "2B N1 A - 29 Shoreditch Heights",
    },
    {
      id: 7455,
      type: "guest-to-host",
      status: "published",
      rating: 8,
      publicReview: "Great property in a fantastic location. Minor issues with WiFi but overall excellent experience.",
      reviewCategory: [
        { category: "cleanliness", rating: 9 },
        { category: "communication", rating: 8 },
        { category: "location", rating: 10 },
        { category: "value", rating: 7 },
      ],
      submittedAt: "2023-10-02 09:15:33",
      guestName: "James Wilson",
      listingName: "1B S2 B - 15 Camden Lock",
    },
    {
      id: 7456,
      type: "guest-to-host",
      status: "published",
      rating: 10,
      publicReview: "Absolutely perfect! Everything was exactly as described. Will definitely book again.",
      reviewCategory: [
        { category: "cleanliness", rating: 10 },
        { category: "communication", rating: 10 },
        { category: "location", rating: 9 },
        { category: "value", rating: 10 },
      ],
      submittedAt: "2023-11-18 16:45:12",
      guestName: "Sarah Chen",
      listingName: "Studio W1 C - 8 Fitzrovia Square",
    },
    {
      id: 7457,
      type: "guest-to-host",
      status: "pending",
      rating: 6,
      publicReview: "Property was okay but had some maintenance issues. Hot water was inconsistent.",
      reviewCategory: [
        { category: "cleanliness", rating: 7 },
        { category: "communication", rating: 8 },
        { category: "location", rating: 8 },
        { category: "value", rating: 5 },
      ],
      submittedAt: "2023-12-01 11:20:45",
      guestName: "Michael Brown",
      listingName: "2B N1 A - 29 Shoreditch Heights",
    },
  ],
}

export interface ReviewCategory {
  category: string
  rating: number
}

export interface HostawayReview {
  id: number
  type: string
  status: string
  rating: number | null
  publicReview: string
  reviewCategory: ReviewCategory[]
  submittedAt: string
  guestName: string
  listingName: string
}

export interface NormalizedReview {
  id: number
  type: "host-to-guest" | "guest-to-host"
  status: "published" | "pending" | "rejected"
  overallRating: number | null
  review: string
  categories: ReviewCategory[]
  submittedAt: string
  guestName: string
  listingName: string
  isSelected?: boolean // For manager selection
}

function normalizeReviews(hostawayData: any): NormalizedReview[] {
  if (!hostawayData.result || !Array.isArray(hostawayData.result)) {
    return []
  }

  return hostawayData.result.map((review: HostawayReview) => ({
    id: review.id,
    type: review.type as "host-to-guest" | "guest-to-host",
    status: review.status as "published" | "pending" | "rejected",
    overallRating: review.rating,
    review: review.publicReview,
    categories: review.reviewCategory || [],
    submittedAt: review.submittedAt,
    guestName: review.guestName,
    listingName: review.listingName,
    isSelected: false, // Default to not selected for public display
  }))
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const listing = searchParams.get("listing")
    const status = searchParams.get("status")
    const type = searchParams.get("type")

    console.log("[v0] Hostaway API called with params:", { listing, status, type }) // Added debug logging

    // In a real implementation, you would call the Hostaway API here
    // const response = await fetch(`https://api.hostaway.com/v1/reviews?accountId=${ACCOUNT_ID}`, {
    //   headers: {
    //     'Authorization': `Bearer ${API_KEY}`,
    //     'Content-Type': 'application/json'
    //   }
    // })
    // const data = await response.json()

    // For now, use mock data
    let normalizedReviews = normalizeReviews(mockReviewData)

    console.log("[v0] Normalized reviews count:", normalizedReviews.length) // Added debug logging

    // Apply filters
    if (listing) {
      normalizedReviews = normalizedReviews.filter((review) =>
        review.listingName.toLowerCase().includes(listing.toLowerCase()),
      )
    }

    if (status) {
      normalizedReviews = normalizedReviews.filter((review) => review.status === status)
    }

    if (type) {
      normalizedReviews = normalizedReviews.filter((review) => review.type === type)
    }

    console.log("[v0] Final filtered reviews count:", normalizedReviews.length) // Added debug logging

    const response = {
      success: true,
      data: normalizedReviews,
      total: normalizedReviews.length,
    }

    console.log("[v0] Returning response:", {
      success: response.success,
      dataLength: response.data.length,
      total: response.total,
    }) // Added debug logging

    return NextResponse.json(response)
  } catch (error) {
    console.error("Error fetching reviews:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch reviews" }, { status: 500 })
  }
}
