"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
import type { NormalizedReview } from "@/lib/types"

const StarIcon = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
)

const CalendarIcon = () => (
  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
    />
  </svg>
)

const UserIcon = () => (
  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
    />
  </svg>
)

const MapPinIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
    />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
)

interface ReviewsTableProps {
  reviews: NormalizedReview[]
  selectedReviews: Set<number>
  onToggleSelection: (reviewId: number) => void
}

export function ReviewsTable({ reviews, selectedReviews, onToggleSelection }: ReviewsTableProps) {
  const [sortBy, setSortBy] = useState<"date" | "rating" | "property">("date")
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc")

  const sortedReviews = [...reviews].sort((a, b) => {
    let comparison = 0

    switch (sortBy) {
      case "date":
        comparison = new Date(a.submittedAt).getTime() - new Date(b.submittedAt).getTime()
        break
      case "rating":
        comparison = (a.overallRating || 0) - (b.overallRating || 0)
        break
      case "property":
        comparison = a.listingName.localeCompare(b.listingName)
        break
    }

    return sortOrder === "asc" ? comparison : -comparison
  })

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "published":
        return "bg-emerald-100 text-emerald-800"
      case "pending":
        return "bg-amber-100 text-amber-800"
      default:
        return "bg-stone-100 text-stone-800"
    }
  }

  const renderStars = (rating: number | null) => {
    if (!rating) return <span className="text-stone-500">No rating</span>

    return (
      <div className="flex items-center gap-1">
        <StarIcon />
        <span className="font-medium text-emerald-800">{rating}/10</span>
      </div>
    )
  }

  return (
    <Card className="border-stone-200 shadow-sm bg-white">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-emerald-800">Reviews</CardTitle>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              className="border-stone-200 text-stone-700 hover:bg-stone-50 bg-transparent"
              onClick={() => {
                setSortBy("date")
                setSortOrder(sortOrder === "asc" ? "desc" : "asc")
              }}
            >
              Sort by Date {sortBy === "date" && (sortOrder === "asc" ? "↑" : "↓")}
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="border-stone-200 text-stone-700 hover:bg-stone-50 bg-transparent"
              onClick={() => {
                setSortBy("rating")
                setSortOrder(sortOrder === "asc" ? "desc" : "asc")
              }}
            >
              Sort by Rating {sortBy === "rating" && (sortOrder === "asc" ? "↑" : "↓")}
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {sortedReviews.map((review) => (
            <div
              key={review.id}
              className="flex items-start gap-4 p-4 border border-stone-200 rounded-lg hover:bg-stone-50 transition-colors"
            >
              <Checkbox
                checked={selectedReviews.has(review.id)}
                onCheckedChange={() => onToggleSelection(review.id)}
                className="mt-1"
              />

              <div className="flex-1 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <MapPinIcon />
                    <span className="font-medium text-emerald-800">{review.listingName}</span>
                    <Badge className={getStatusColor(review.status)}>{review.status}</Badge>
                    <Badge variant="outline" className="border-stone-200 text-stone-600">
                      {review.type}
                    </Badge>
                  </div>
                  {renderStars(review.overallRating)}
                </div>

                <p className="text-sm text-stone-600 line-clamp-2">{review.review}</p>

                <div className="flex items-center gap-4 text-xs text-stone-500">
                  <div className="flex items-center gap-1">
                    <UserIcon />
                    {review.guestName}
                  </div>
                  <div className="flex items-center gap-1">
                    <CalendarIcon />
                    {formatDate(review.submittedAt)}
                  </div>
                </div>

                {review.categories.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {review.categories.map((category, index) => (
                      <div key={index} className="flex items-center gap-1 text-xs">
                        <span className="capitalize text-stone-600">{category.category.replace("_", " ")}:</span>
                        <span className="font-medium text-emerald-700">{category.rating}/10</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}

          {sortedReviews.length === 0 && (
            <div className="text-center py-8 text-stone-500">No reviews found matching your filters.</div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
