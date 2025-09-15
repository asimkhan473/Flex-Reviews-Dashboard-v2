"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { NormalizedReview } from "@/lib/types"

interface ReviewsChartProps {
  reviews: NormalizedReview[]
}

export function ReviewsChart({ reviews }: ReviewsChartProps) {
  // Prepare data for rating distribution chart
  const ratingDistribution = Array.from({ length: 10 }, (_, i) => {
    const rating = i + 1
    const count = reviews.filter((r) => r.overallRating === rating).length
    return { rating, count }
  })

  const maxCount = Math.max(...ratingDistribution.map((item) => item.count))

  // Prepare data for monthly trends
  const monthlyData = reviews.reduce(
    (acc, review) => {
      const date = new Date(review.submittedAt)
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`

      if (!acc[monthKey]) {
        acc[monthKey] = { month: monthKey, count: 0, avgRating: 0, totalRating: 0, ratingCount: 0 }
      }

      acc[monthKey].count++
      if (review.overallRating) {
        acc[monthKey].totalRating += review.overallRating
        acc[monthKey].ratingCount++
        acc[monthKey].avgRating = acc[monthKey].totalRating / acc[monthKey].ratingCount
      }

      return acc
    },
    {} as Record<string, any>,
  )

  const monthlyTrends = Object.values(monthlyData).sort((a: any, b: any) => a.month.localeCompare(b.month))
  const maxMonthlyCount = Math.max(...monthlyTrends.map((item: any) => item.count))

  return (
    <>
      <Card className="border-stone-200 shadow-sm bg-white">
        <CardHeader>
          <CardTitle className="text-emerald-800">Rating Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {ratingDistribution.map((item) => (
              <div key={item.rating} className="flex items-center gap-4">
                <div className="w-8 text-sm font-medium text-stone-600">{item.rating}/10</div>
                <div className="flex-1 bg-stone-100 rounded-full h-6 relative overflow-hidden">
                  <div
                    className="bg-emerald-600 h-full rounded-full transition-all duration-500 flex items-center justify-end pr-2"
                    style={{ width: maxCount > 0 ? `${(item.count / maxCount) * 100}%` : "0%" }}
                  >
                    {item.count > 0 && <span className="text-xs font-medium text-white">{item.count}</span>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="border-stone-200 shadow-sm bg-white">
        <CardHeader>
          <CardTitle className="text-emerald-800">Monthly Review Trends</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {monthlyTrends.map((item: any) => (
              <div key={item.month} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-medium text-stone-700">
                    {new Date(item.month + "-01").toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                    })}
                  </div>
                  <div className="text-xs text-stone-500">
                    {item.count} reviews • Avg: {item.avgRating.toFixed(1)}/10
                  </div>
                </div>
                <div className="flex gap-2">
                  <div className="flex-1 bg-stone-100 rounded-full h-4 relative overflow-hidden">
                    <div
                      className="bg-emerald-600 h-full rounded-full transition-all duration-500"
                      style={{ width: maxMonthlyCount > 0 ? `${(item.count / maxMonthlyCount) * 100}%` : "0%" }}
                    />
                  </div>
                  <div className="flex-1 bg-stone-100 rounded-full h-4 relative overflow-hidden">
                    <div
                      className="bg-amber-500 h-full rounded-full transition-all duration-500"
                      style={{ width: `${(item.avgRating / 10) * 100}%` }}
                    />
                  </div>
                </div>
                <div className="flex justify-between text-xs text-stone-500">
                  <span>Review Count</span>
                  <span>Average Rating</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </>
  )
}
