"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import type { NormalizedReview, ReviewFilters } from "@/lib/types"
import { ReviewsTable } from "@/components/reviews-table"
import { ReviewsChart } from "@/components/reviews-chart"
import { GoogleReviewsSection } from "@/components/google-reviews-section"
import { DatabaseManagement } from "@/components/database-management"
import Link from "next/link"

const StarIcon = () => (
  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
)

const FilterIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.707A1 1 0 013 7V4z"
    />
  </svg>
)

const TrendingUpIcon = () => (
  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
  </svg>
)

const MessageSquareIcon = () => (
  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
    />
  </svg>
)

const CheckCircleIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
    />
  </svg>
)

const HomeIcon = () => (
  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
    />
  </svg>
)

export default function Dashboard() {
  const [reviews, setReviews] = useState<NormalizedReview[]>([])
  const [filteredReviews, setFilteredReviews] = useState<NormalizedReview[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedReviews, setSelectedReviews] = useState<Set<number>>(new Set())
  const [filters, setFilters] = useState<ReviewFilters>({
    listing: "all",
    status: "all",
    type: "all",
    rating: undefined,
  })

  useEffect(() => {
    fetchReviews()
  }, [])

  useEffect(() => {
    applyFilters()
  }, [reviews, filters])

  const getSampleReviews = (): NormalizedReview[] => [
    {
      id: 1,
      guestName: "Sarah Johnson",
      listingName: "Downtown Loft",
      overallRating: 9.2,
      comment:
        "Amazing stay! The location was perfect and the host was incredibly responsive. The apartment was exactly as described and very clean.",
      status: "published",
      type: "guest-to-host",
      createdAt: "2024-01-15T10:30:00Z",
      isSelected: true,
      categories: {
        cleanliness: 9.5,
        communication: 9.0,
        location: 10.0,
        value: 8.5,
      },
    },
    {
      id: 2,
      guestName: "Michael Chen",
      listingName: "Cozy Studio",
      overallRating: 8.7,
      comment:
        "Great little place for a weekend getaway. Very cozy and well-equipped kitchen. Would definitely stay again!",
      status: "published",
      type: "guest-to-host",
      createdAt: "2024-01-12T14:20:00Z",
      isSelected: true,
      categories: {
        cleanliness: 8.5,
        communication: 9.0,
        location: 8.0,
        value: 9.0,
      },
    },
    {
      id: 3,
      guestName: "Emma Wilson",
      listingName: "Garden View Apartment",
      overallRating: 7.8,
      comment:
        "Nice apartment with a beautiful garden view. The check-in process was smooth and the host provided helpful local recommendations.",
      status: "pending",
      type: "guest-to-host",
      createdAt: "2024-01-10T09:15:00Z",
      isSelected: false,
      categories: {
        cleanliness: 8.0,
        communication: 8.5,
        location: 7.5,
        value: 7.5,
      },
    },
    {
      id: 4,
      guestName: "David Rodriguez",
      listingName: "Downtown Loft",
      overallRating: 9.5,
      comment:
        "Exceptional experience! The loft exceeded all expectations. Modern amenities, great location, and outstanding host communication.",
      status: "published",
      type: "guest-to-host",
      createdAt: "2024-01-08T16:45:00Z",
      isSelected: true,
      categories: {
        cleanliness: 9.5,
        communication: 10.0,
        location: 9.5,
        value: 9.0,
      },
    },
    {
      id: 5,
      guestName: "Lisa Thompson",
      listingName: "Cozy Studio",
      overallRating: 6.5,
      comment:
        "The studio was okay but had some maintenance issues. The host was responsive to our concerns and tried to address them quickly.",
      status: "pending",
      type: "guest-to-host",
      createdAt: "2024-01-05T11:30:00Z",
      isSelected: false,
      categories: {
        cleanliness: 6.0,
        communication: 8.0,
        location: 7.0,
        value: 6.0,
      },
    },
  ]

  const fetchReviews = async () => {
    try {
      console.log("[v0] Fetching reviews from API...")
      const response = await fetch("/api/reviews/hostaway")
      const data = await response.json()
      console.log("[v0] API response:", data)

      if (data.success && Array.isArray(data.data) && data.data.length > 0) {
        setReviews(data.data)
        console.log("[v0] Reviews loaded successfully:", data.data.length, "reviews")
      } else {
        console.log("[v0] API returned no data or invalid format, using sample data")
        const sampleReviews = getSampleReviews()
        setReviews(sampleReviews)
        console.log("[v0] Sample reviews loaded:", sampleReviews.length, "reviews")
      }
    } catch (error) {
      console.error("[v0] Error fetching reviews:", error)
      const sampleReviews = getSampleReviews()
      setReviews(sampleReviews)
      console.log("[v0] Using sample data due to API error")
    } finally {
      setLoading(false)
    }
  }

  const applyFilters = () => {
    if (!Array.isArray(reviews)) {
      setFilteredReviews([])
      return
    }

    let filtered = [...reviews]

    if (filters.listing !== "all") {
      filtered = filtered.filter((review) => review.listingName.toLowerCase().includes(filters.listing!.toLowerCase()))
    }

    if (filters.status !== "all") {
      filtered = filtered.filter((review) => review.status === filters.status)
    }

    if (filters.type !== "all") {
      filtered = filtered.filter((review) => review.type === filters.type)
    }

    if (filters.rating) {
      filtered = filtered.filter((review) => review.overallRating && review.overallRating >= filters.rating!)
    }

    setFilteredReviews(filtered)
  }

  const toggleReviewSelection = (reviewId: number) => {
    const newSelected = new Set(selectedReviews)
    if (newSelected.has(reviewId)) {
      newSelected.delete(reviewId)
    } else {
      newSelected.add(reviewId)
    }
    setSelectedReviews(newSelected)
  }

  const publishSelectedReviews = async () => {
    try {
      const promises = Array.from(selectedReviews).map((reviewId) =>
        fetch(`/api/reviews/${reviewId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ isSelected: true }),
        }),
      )
      await Promise.all(promises)
      setSelectedReviews(new Set())
      // Refresh reviews to show updated selection status
      fetchReviews()
    } catch (error) {
      console.error("Error publishing reviews:", error)
    }
  }

  const getAverageRating = () => {
    const ratingsWithValues = filteredReviews.filter((r) => r.overallRating !== null)
    if (ratingsWithValues.length === 0) return 0
    return ratingsWithValues.reduce((sum, r) => sum + r.overallRating!, 0) / ratingsWithValues.length
  }

  const getUniqueListings = () => {
    if (!Array.isArray(reviews)) return []
    return Array.from(new Set(reviews.map((r) => r.listingName)))
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600 mx-auto"></div>
          <div className="text-lg text-stone-600">Loading reviews...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-stone-50">
      <header className="border-b border-stone-200 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-8">
              <Link href="/" className="text-xl font-bold text-emerald-800">
                the flex.
              </Link>
              <nav className="hidden md:flex space-x-6">
                <Link href="/dashboard" className="text-emerald-700 font-medium">
                  Manager Dashboard
                </Link>
                <Link href="/reviews" className="text-stone-600 hover:text-emerald-700">
                  Public Reviews
                </Link>
              </nav>
            </div>
            <Button
              onClick={publishSelectedReviews}
              disabled={selectedReviews.size === 0}
              className="bg-emerald-600 hover:bg-emerald-700 text-white"
            >
              <CheckCircleIcon />
              <span className="ml-2">Publish Selected ({selectedReviews.size})</span>
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-emerald-800 mb-2">Reviews Dashboard</h1>
          <p className="text-stone-600">Manage and analyze property reviews across all platforms</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="border-stone-200 shadow-sm bg-white">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-stone-600">Total Reviews</CardTitle>
              <MessageSquareIcon />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-emerald-800">{filteredReviews.length}</div>
              <p className="text-xs text-stone-500 mt-1">
                {filteredReviews.filter((r) => r.status === "published").length} published
              </p>
            </CardContent>
          </Card>

          <Card className="border-stone-200 shadow-sm bg-white">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-stone-600">Average Rating</CardTitle>
              <StarIcon />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-emerald-800">{getAverageRating().toFixed(1)}</div>
              <p className="text-xs text-stone-500 mt-1">Out of 10</p>
            </CardContent>
          </Card>

          <Card className="border-stone-200 shadow-sm bg-white">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-stone-600">Properties</CardTitle>
              <HomeIcon />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-emerald-800">{getUniqueListings().length}</div>
              <p className="text-xs text-stone-500 mt-1">Active listings</p>
            </CardContent>
          </Card>

          <Card className="border-stone-200 shadow-sm bg-white">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-stone-600">Pending Reviews</CardTitle>
              <TrendingUpIcon />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-emerald-800">
                {filteredReviews.filter((r) => r.status === "pending").length}
              </div>
              <p className="text-xs text-stone-500 mt-1">Need attention</p>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="hostaway" className="space-y-6">
          <TabsList className="bg-stone-100 p-1">
            <TabsTrigger value="hostaway" className="data-[state=active]:bg-white data-[state=active]:text-emerald-700">
              Hostaway Reviews
            </TabsTrigger>
            <TabsTrigger value="google" className="data-[state=active]:bg-white data-[state=active]:text-emerald-700">
              Google Reviews
            </TabsTrigger>
            <TabsTrigger value="database" className="data-[state=active]:bg-white data-[state=active]:text-emerald-700">
              Database Management
            </TabsTrigger>
          </TabsList>

          <TabsContent value="hostaway" className="space-y-6">
            {/* Filters Card */}
            <Card className="border-stone-200 shadow-sm bg-white">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-emerald-800">
                  <FilterIcon />
                  Filters
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                  <div>
                    <label className="text-sm font-medium text-stone-700 mb-2 block">Property</label>
                    <Select onValueChange={(value) => setFilters({ ...filters, listing: value || "all" })}>
                      <SelectTrigger className="bg-stone-50 border-stone-200">
                        <SelectValue placeholder="All properties" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All properties</SelectItem>
                        {getUniqueListings().map((listing) => (
                          <SelectItem key={listing} value={listing}>
                            {listing}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-stone-700 mb-2 block">Status</label>
                    <Select onValueChange={(value) => setFilters({ ...filters, status: value || "all" })}>
                      <SelectTrigger className="bg-stone-50 border-stone-200">
                        <SelectValue placeholder="All statuses" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All statuses</SelectItem>
                        <SelectItem value="published">Published</SelectItem>
                        <SelectItem value="pending">Pending</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-stone-700 mb-2 block">Type</label>
                    <Select onValueChange={(value) => setFilters({ ...filters, type: value || "all" })}>
                      <SelectTrigger className="bg-stone-50 border-stone-200">
                        <SelectValue placeholder="All types" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All types</SelectItem>
                        <SelectItem value="guest-to-host">Guest to Host</SelectItem>
                        <SelectItem value="host-to-guest">Host to Guest</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-stone-700 mb-2 block">Min Rating</label>
                    <Select
                      onValueChange={(value) => setFilters({ ...filters, rating: value ? Number(value) : undefined })}
                    >
                      <SelectTrigger className="bg-stone-50 border-stone-200">
                        <SelectValue placeholder="Any rating" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="0">Any rating</SelectItem>
                        <SelectItem value="8">8+ stars</SelectItem>
                        <SelectItem value="6">6+ stars</SelectItem>
                        <SelectItem value="4">4+ stars</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="text-sm font-medium text-stone-700 mb-2 block">Search</label>
                    <Input
                      placeholder="Search reviews..."
                      className="bg-stone-50 border-stone-200"
                      onChange={(e) => setFilters({ ...filters, listing: e.target.value || "all" })}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <ReviewsChart reviews={filteredReviews} />
            </div>

            {/* Reviews Table */}
            <ReviewsTable
              reviews={filteredReviews}
              selectedReviews={selectedReviews}
              onToggleSelection={toggleReviewSelection}
            />
          </TabsContent>

          <TabsContent value="google">
            <GoogleReviewsSection />
          </TabsContent>

          <TabsContent value="database">
            <DatabaseManagement />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
