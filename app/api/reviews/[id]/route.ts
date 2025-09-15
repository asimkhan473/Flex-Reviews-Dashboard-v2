import { type NextRequest, NextResponse } from "next/server"

// Mock storage for review selections (in production, this would be a database)
const reviewSelections: Record<number, boolean> = {}

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const reviewId = Number.parseInt(params.id)
    const { isSelected } = await request.json()

    // Update the selection status
    reviewSelections[reviewId] = isSelected

    return NextResponse.json({
      success: true,
      message: `Review ${isSelected ? "selected" : "deselected"} for public display`,
    })
  } catch (error) {
    console.error("Error updating review selection:", error)
    return NextResponse.json({ success: false, error: "Failed to update review selection" }, { status: 500 })
  }
}

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const reviewId = Number.parseInt(params.id)
    const isSelected = reviewSelections[reviewId] || false

    return NextResponse.json({
      success: true,
      data: { id: reviewId, isSelected },
    })
  } catch (error) {
    console.error("Error fetching review selection:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch review selection" }, { status: 500 })
  }
}
