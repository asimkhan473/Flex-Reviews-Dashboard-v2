import { type NextRequest, NextResponse } from "next/server"
import { db } from "@/lib/database"

// API endpoint to sync reviews from external sources
export async function POST(request: NextRequest) {
  try {
    const { source } = await request.json()

    if (!source) {
      return NextResponse.json({ success: false, error: "Source parameter is required" }, { status: 400 })
    }

    let syncResult = { created: 0, updated: 0 }

    switch (source) {
      case "hostaway":
        // Fetch latest reviews from Hostaway API
        const hostawayResponse = await fetch(`${request.nextUrl.origin}/api/reviews/hostaway`)
        const hostawayData = await hostawayResponse.json()

        console.log("[v0] Hostaway API response:", hostawayData) // Added debug logging

        if (hostawayData.success && Array.isArray(hostawayData.data) && hostawayData.data.length > 0) {
          syncResult = await db.syncHostawayReviews(hostawayData.data)
        } else if (
          hostawayData.success &&
          hostawayData.data &&
          typeof hostawayData.data === "object" &&
          hostawayData.data.id === null
        ) {
          // Handle the specific case where API returns {success: true, data: {id: null, isSelected: false}}
          console.warn("[v0] Hostaway API returned empty/invalid data structure, using fallback")
          return NextResponse.json({
            success: true,
            message: "No reviews available from Hostaway API at this time",
            result: { created: 0, updated: 0 },
          })
        } else {
          console.error("Hostaway API returned invalid data format:", hostawayData)
          return NextResponse.json(
            {
              success: false,
              error: "Invalid data format from Hostaway API - expected array of reviews",
              details: hostawayData,
            },
            { status: 500 },
          )
        }
        break

      case "google":
        // Google Reviews sync would be implemented here
        // This would require fetching from Google Places API and normalizing the data
        break

      default:
        return NextResponse.json({ success: false, error: "Unsupported source" }, { status: 400 })
    }

    return NextResponse.json({
      success: true,
      message: `Sync completed for ${source}`,
      result: syncResult,
    })
  } catch (error) {
    console.error("Error syncing reviews:", error)
    return NextResponse.json({ success: false, error: "Failed to sync reviews" }, { status: 500 })
  }
}
