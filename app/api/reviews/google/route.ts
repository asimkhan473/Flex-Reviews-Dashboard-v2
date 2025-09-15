import { type NextRequest, NextResponse } from "next/server"

// Google Places API integration for fetching reviews
// Note: This requires a Google Cloud API key with Places API enabled

export interface GoogleReview {
  author_name: string
  author_url?: string
  language: string
  profile_photo_url?: string
  rating: number
  relative_time_description: string
  text: string
  time: number
}

export interface GooglePlaceDetails {
  place_id: string
  name: string
  rating: number
  user_ratings_total: number
  reviews: GoogleReview[]
}

// Mock Google Reviews data for demonstration
const mockGoogleReviews: GooglePlaceDetails = {
  place_id: "ChIJN1t_tDeuEmsRUsoyG83frY4",
  name: "the flex. - Shoreditch Heights",
  rating: 4.3,
  user_ratings_total: 127,
  reviews: [
    {
      author_name: "Emma Thompson",
      language: "en",
      profile_photo_url: "https://lh3.googleusercontent.com/a-/default-user=s128-c0x00000000-cc-rp-mo",
      rating: 5,
      relative_time_description: "2 weeks ago",
      text: "Fantastic location in Shoreditch! The apartment was modern, clean, and had everything we needed. Great communication from the team.",
      time: 1703097600,
    },
    {
      author_name: "David Chen",
      language: "en",
      rating: 4,
      relative_time_description: "1 month ago",
      text: "Good value for money. The building is well-maintained and the location is perfect for exploring London. Minor issues with WiFi speed.",
      time: 1700419200,
    },
    {
      author_name: "Sophie Williams",
      language: "en",
      rating: 5,
      relative_time_description: "2 months ago",
      text: "Absolutely loved our stay! The apartment exceeded our expectations. Clean, stylish, and in a great neighborhood. Will definitely book again.",
      time: 1697740800,
    },
    {
      author_name: "Marco Rodriguez",
      language: "en",
      rating: 4,
      relative_time_description: "3 months ago",
      text: "Great location and modern amenities. The check-in process was smooth and the apartment was exactly as described. Highly recommend!",
      time: 1695062400,
    },
    {
      author_name: "Lisa Johnson",
      language: "en",
      rating: 3,
      relative_time_description: "4 months ago",
      text: "Decent stay overall. The location is excellent but the apartment could use some maintenance. Hot water was inconsistent during our visit.",
      time: 1692384000,
    },
  ],
}

async function fetchGoogleReviews(placeId: string, apiKey: string): Promise<GooglePlaceDetails | null> {
  try {
    // In a real implementation, you would make this API call:
    // const response = await fetch(
    //   `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&fields=name,rating,user_ratings_total,reviews&key=${apiKey}`
    // )
    // const data = await response.json()
    // return data.result

    // For demonstration, return mock data
    return mockGoogleReviews
  } catch (error) {
    console.error("Error fetching Google reviews:", error)
    return null
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const placeId = searchParams.get("place_id")

    if (!placeId) {
      return NextResponse.json({ success: false, error: "place_id parameter is required" }, { status: 400 })
    }

    // In production, you would get this from environment variables
    const apiKey = process.env.GOOGLE_PLACES_API_KEY

    if (!apiKey) {
      return NextResponse.json(
        {
          success: false,
          error: "Google Places API key not configured",
          note: "Set GOOGLE_PLACES_API_KEY environment variable",
        },
        { status: 500 },
      )
    }

    const googleData = await fetchGoogleReviews(placeId, apiKey)

    if (!googleData) {
      return NextResponse.json({ success: false, error: "Failed to fetch Google reviews" }, { status: 500 })
    }

    // Normalize Google reviews to match our internal format
    const normalizedReviews = googleData.reviews.map((review, index) => ({
      id: `google-${Date.now()}-${index}`,
      type: "google-review" as const,
      status: "published" as const,
      overallRating: review.rating * 2, // Convert 5-point to 10-point scale
      review: review.text,
      categories: [], // Google reviews don't have category breakdowns
      submittedAt: new Date(review.time * 1000).toISOString(),
      guestName: review.author_name,
      listingName: googleData.name,
      source: "google" as const,
      profilePhoto: review.profile_photo_url,
      relativeTime: review.relative_time_description,
    }))

    return NextResponse.json({
      success: true,
      data: {
        place: {
          name: googleData.name,
          rating: googleData.rating,
          totalReviews: googleData.user_ratings_total,
        },
        reviews: normalizedReviews,
        limitations: {
          maxReviews: 5,
          note: "Google Places API typically returns only 5 most relevant reviews",
          recommendation: "Consider Google My Business API for more comprehensive review access",
        },
      },
      total: normalizedReviews.length,
    })
  } catch (error) {
    console.error("Error in Google reviews API:", error)
    return NextResponse.json({ success: false, error: "Internal server error" }, { status: 500 })
  }
}
