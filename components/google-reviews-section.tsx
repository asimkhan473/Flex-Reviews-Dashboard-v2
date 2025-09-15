"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"

const StarIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
)

const ExternalLinkIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
    />
  </svg>
)

const AlertCircleIcon = () => (
  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>
)

const RefreshIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
    />
  </svg>
)

interface GoogleReview {
  id: string
  type: "google-review"
  status: "published"
  overallRating: number
  review: string
  categories: []
  submittedAt: string
  guestName: string
  listingName: string
  source: "google"
  profilePhoto?: string
  relativeTime: string
}

interface GoogleReviewsData {
  place: {
    name: string
    rating: number
    totalReviews: number
  }
  reviews: GoogleReview[]
  limitations: {
    maxReviews: number
    note: string
    recommendation: string
  }
}

export function GoogleReviewsSection() {
  const [googleReviews, setGoogleReviews] = useState<GoogleReviewsData | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [placeId, setPlaceId] = useState("ChIJN1t_tDeuEmsRUsoyG83frY4") // Default place ID

  const fetchGoogleReviews = async () => {
    if (!placeId.trim()) {
      setError("Please enter a valid Google Place ID")
      return
    }

    setLoading(true)
    setError(null)

    try {
      const response = await fetch(`/api/reviews/google?place_id=${encodeURIComponent(placeId)}`)
      const data = await response.json()

      if (data.success) {
        setGoogleReviews(data.data)
      } else {
        setError(data.error || "Failed to fetch Google reviews")
      }
    } catch (err) {
      setError("Network error occurred while fetching reviews")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    // Auto-fetch on component mount with default place ID
    fetchGoogleReviews()
  }, [])

  const renderStars = (rating: number) => {
    const stars = Math.round(rating / 2) // Convert 10-point to 5-point scale
    return (
      <div className="flex items-center gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <StarIcon key={i} />
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <Card className="border-stone-200 shadow-sm bg-white">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-emerald-800">
            <ExternalLinkIcon />
            Google Reviews Integration
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-2">
            <Input
              placeholder="Enter Google Place ID (e.g., ChIJN1t_tDeuEmsRUsoyG83frY4)"
              value={placeId}
              onChange={(e) => setPlaceId(e.target.value)}
              className="flex-1 bg-stone-50 border-stone-200"
            />
            <Button
              onClick={fetchGoogleReviews}
              disabled={loading}
              className="bg-emerald-600 hover:bg-emerald-700 text-white"
            >
              {loading ? <RefreshIcon /> : "Fetch Reviews"}
            </Button>
          </div>

          {error && (
            <Alert variant="destructive">
              <AlertCircleIcon />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {googleReviews && (
            <Alert>
              <AlertCircleIcon />
              <AlertDescription>
                <strong>API Limitations:</strong> {googleReviews.limitations.note}.{" "}
                {googleReviews.limitations.recommendation}
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      {googleReviews && (
        <>
          {/* Google Place Summary */}
          <Card className="border-stone-200 shadow-sm bg-white">
            <CardHeader>
              <CardTitle className="text-emerald-800">{googleReviews.place.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  {renderStars(googleReviews.place.rating * 2)}
                  <span className="font-medium text-emerald-800">{googleReviews.place.rating}</span>
                </div>
                <Badge variant="secondary" className="bg-stone-100 text-stone-700">
                  {googleReviews.place.totalReviews} total reviews
                </Badge>
                <Badge variant="outline" className="border-stone-200 text-stone-600">
                  Showing {googleReviews.reviews.length} reviews
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* Google Reviews List */}
          <div className="space-y-4">
            {googleReviews.reviews.map((review) => (
              <Card key={review.id} className="border-stone-200 shadow-sm bg-white">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        {review.profilePhoto ? (
                          <img
                            src={review.profilePhoto || "/placeholder.svg"}
                            alt={review.guestName}
                            className="w-10 h-10 rounded-full"
                          />
                        ) : (
                          <div className="w-10 h-10 bg-emerald-600 rounded-full flex items-center justify-center text-white font-semibold">
                            {review.guestName.charAt(0)}
                          </div>
                        )}
                        <div>
                          <div className="font-semibold text-emerald-800">{review.guestName}</div>
                          <div className="text-sm text-stone-500">{review.relativeTime}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {renderStars(review.overallRating)}
                        <Badge variant="outline" className="text-xs border-stone-200 text-stone-600">
                          Google
                        </Badge>
                      </div>
                    </div>

                    <p className="text-stone-700 leading-relaxed">{review.review}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
