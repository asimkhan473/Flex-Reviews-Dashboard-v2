"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Star, MapPin, Calendar, Filter, Upload, FileText } from "lucide-react"
import type { NormalizedReview } from "@/lib/types"

export default function ReviewsPage() {
  const [reviews, setReviews] = useState<NormalizedReview[]>([])
  const [filteredReviews, setFilteredReviews] = useState<NormalizedReview[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedProperty, setSelectedProperty] = useState<string>("all")
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)

  useEffect(() => {
    // Add sample data if no reviews are loaded
    const sampleReviews: NormalizedReview[] = [
      {
        id: 1,
        type: "guest-to-host",
        status: "published",
        overallRating: 9,
        review:
          "Amazing stay! The apartment was spotless and exactly as described. Great location with easy access to public transport. The host was very responsive and helpful throughout our stay.",
        categories: [
          { category: "cleanliness", rating: 10 },
          { category: "communication", rating: 9 },
          { category: "location", rating: 8 },
        ],
        submittedAt: "2024-01-15T10:30:00Z",
        guestName: "Sarah Johnson",
        listingName: "Modern Downtown Apartment",
        isSelected: true,
      },
      {
        id: 2,
        type: "guest-to-host",
        status: "published",
        overallRating: 8,
        review:
          "Great property with excellent amenities. The kitchen was well-equipped and the bed was very comfortable. Only minor issue was the WiFi was a bit slow, but overall a wonderful experience.",
        categories: [
          { category: "cleanliness", rating: 9 },
          { category: "communication", rating: 8 },
          { category: "location", rating: 9 },
        ],
        submittedAt: "2024-01-10T14:20:00Z",
        guestName: "Michael Chen",
        listingName: "Cozy Studio Near Park",
        isSelected: true,
      },
      {
        id: 3,
        type: "guest-to-host",
        status: "published",
        overallRating: 10,
        review:
          "Perfect stay! Everything was exactly as advertised. The host went above and beyond to make sure we had everything we needed. Would definitely stay here again!",
        categories: [
          { category: "cleanliness", rating: 10 },
          { category: "communication", rating: 10 },
          { category: "location", rating: 9 },
        ],
        submittedAt: "2024-01-05T16:45:00Z",
        guestName: "Emma Rodriguez",
        listingName: "Luxury Penthouse Suite",
        isSelected: true,
      },
    ]

    setReviews(sampleReviews)
    setLoading(false)

    // Also try to fetch from API
    fetchPublishedReviews()
  }, [])

  useEffect(() => {
    if (selectedProperty === "all") {
      setFilteredReviews(reviews)
    } else {
      setFilteredReviews(reviews.filter((review) => review.listingName === selectedProperty))
    }
  }, [reviews, selectedProperty])

  const fetchPublishedReviews = async () => {
    try {
      console.log("[v0] Fetching reviews from API...")
      const response = await fetch("/api/reviews/hostaway?status=published")
      const data = await response.json()
      console.log("[v0] API response:", data)

      if (data.success && Array.isArray(data.data)) {
        // Only show guest-to-host reviews for public display
        const guestReviews = data.data.filter((review: NormalizedReview) => review.type === "guest-to-host")
        setReviews(guestReviews)
      } else {
        console.log("[v0] API returned error or invalid data, keeping sample data:", data)
        // Keep existing sample data if API fails
      }
    } catch (error) {
      console.error("Error fetching reviews:", error)
      // Keep existing sample data if API fails
    }
  }

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    setUploadedFile(file)

    try {
      const text = await file.text()
      const jsonData = JSON.parse(text)

      // Try to normalize the uploaded JSON data
      let uploadedReviews: NormalizedReview[] = []

      if (Array.isArray(jsonData)) {
        // Direct array of reviews
        uploadedReviews = jsonData.map((review, index) => ({
          id: review.id || index,
          type: review.type || "guest-to-host",
          status: review.status || "published",
          overallRating: review.overallRating || review.rating || null,
          review: review.review || review.publicReview || review.comment || "",
          categories: review.categories || review.reviewCategory || [],
          submittedAt: review.submittedAt || review.createdAt || new Date().toISOString(),
          guestName: review.guestName || review.name || "Anonymous",
          listingName: review.listingName || review.property || "Unknown Property",
          isSelected: review.isSelected || false,
        }))
      } else if (jsonData.result && Array.isArray(jsonData.result)) {
        // Hostaway format
        uploadedReviews = jsonData.result.map((review: any) => ({
          id: review.id,
          type: review.type || "guest-to-host",
          status: review.status || "published",
          overallRating: review.rating,
          review: review.publicReview || review.review || "",
          categories: review.reviewCategory || [],
          submittedAt: review.submittedAt,
          guestName: review.guestName,
          listingName: review.listingName,
          isSelected: false,
        }))
      } else if (jsonData.data && Array.isArray(jsonData.data)) {
        // API response format
        uploadedReviews = jsonData.data
      }

      setReviews(uploadedReviews)
      setLoading(false)
    } catch (error) {
      console.error("Error parsing JSON file:", error)
      alert("Error parsing JSON file. Please check the format.")
    }
  }

  const getUniqueProperties = () => {
    return Array.from(new Set(reviews.map((r) => r.listingName)))
  }

  const getAverageRating = () => {
    const ratingsWithValues = filteredReviews.filter((r) => r.overallRating !== null)
    if (ratingsWithValues.length === 0) return 0
    return ratingsWithValues.reduce((sum, r) => sum + r.overallRating!, 0) / ratingsWithValues.length
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  const renderStars = (rating: number) => {
    const fullStars = Math.floor(rating / 2) // Convert 10-point to 5-point scale
    const hasHalfStar = rating % 2 >= 1
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0)

    return (
      <div className="flex items-center gap-1">
        {Array.from({ length: fullStars }).map((_, i) => (
          <Star key={`full-${i}`} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
        ))}
        {hasHalfStar && <Star className="w-4 h-4 fill-yellow-400/50 text-yellow-400" />}
        {Array.from({ length: emptyStars }).map((_, i) => (
          <Star key={`empty-${i}`} className="w-4 h-4 text-gray-300" />
        ))}
        <span className="ml-2 text-sm font-medium">{(rating / 2).toFixed(1)}</span>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg">Loading reviews...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="bg-card border-b">
        <div className="max-w-6xl mx-auto p-6">
          {/* JSON upload section */}
          <div className="mb-8 p-6 bg-muted rounded-lg">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Upload className="w-5 h-5" />
              Upload Reviews JSON File
            </h3>
            <div className="space-y-4">
              <div>
                <Label htmlFor="json-upload">Select JSON file containing reviews</Label>
                <Input id="json-upload" type="file" accept=".json" onChange={handleFileUpload} className="mt-2" />
              </div>
              {uploadedFile && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <FileText className="w-4 h-4" />
                  <span>Uploaded: {uploadedFile.name}</span>
                </div>
              )}
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">
                  Upload a JSON file with review data. Supports multiple formats:
                </p>
                <details className="text-xs">
                  <summary className="cursor-pointer text-primary hover:underline">View sample JSON formats</summary>
                  <div className="mt-2 p-3 bg-background rounded border space-y-2">
                    <div>
                      <strong>Simple Array Format:</strong>
                      <pre className="text-xs bg-muted p-2 rounded mt-1 overflow-x-auto">
                        {`[
  {
    "id": 1,
    "rating": 9,
    "comment": "Great stay!",
    "name": "John Doe",
    "property": "Downtown Apt",
    "createdAt": "2024-01-15"
  }
]`}
                      </pre>
                    </div>
                    <div>
                      <strong>Hostaway API Format:</strong>
                      <pre className="text-xs bg-muted p-2 rounded mt-1 overflow-x-auto">
                        {`{
  "result": [
    {
      "id": 1,
      "rating": 9,
      "publicReview": "Amazing place!",
      "guestName": "Jane Smith",
      "listingName": "City Center Loft"
    }
  ]
}`}
                      </pre>
                    </div>
                  </div>
                </details>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Property Image Placeholder */}
            <div className="lg:col-span-2">
              <div className="aspect-video bg-muted rounded-lg flex items-center justify-center mb-4">
                <img src="/modern-apartment.png" alt="Property" className="w-full h-full object-cover rounded-lg" />
              </div>
              <div className="grid grid-cols-4 gap-2">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="aspect-square bg-muted rounded-lg flex items-center justify-center">
                    <img
                      src={`/apartment-room-.jpg?height=150&width=150&query=apartment room ${i + 1}`}
                      alt={`Property view ${i + 1}`}
                      className="w-full h-full object-cover rounded-lg"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Property Details */}
            <div className="space-y-6">
              <div>
                <h1 className="text-3xl font-bold text-foreground mb-2">the flex. Properties</h1>
                <div className="flex items-center gap-2 text-muted-foreground mb-4">
                  <MapPin className="w-4 h-4" />
                  <span>London, UK</span>
                </div>
                <div className="flex items-center gap-4 mb-4">
                  {renderStars(getAverageRating())}
                  <span className="text-sm text-muted-foreground">({filteredReviews.length} reviews)</span>
                </div>
              </div>

              <Card>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-2xl font-bold">£150</span>
                      <span className="text-muted-foreground">per night</span>
                    </div>
                    <Button className="w-full bg-primary">Book Now</Button>
                  </div>
                </CardContent>
              </Card>

              <div className="space-y-3">
                <h3 className="font-semibold">Amenities</h3>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>• WiFi</div>
                  <div>• Kitchen</div>
                  <div>• Washing machine</div>
                  <div>• Air conditioning</div>
                  <div>• Parking</div>
                  <div>• Gym access</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="max-w-6xl mx-auto p-6">
        <div className="space-y-6">
          {/* Reviews Header */}
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-2">Guest Reviews</h2>
              <div className="flex items-center gap-4">
                {renderStars(getAverageRating())}
                <span className="text-muted-foreground">
                  {getAverageRating().toFixed(1)} out of 5 • {filteredReviews.length} reviews
                </span>
              </div>
            </div>

            {/* Property Filter */}
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-muted-foreground" />
              <Select onValueChange={setSelectedProperty} defaultValue="all">
                <SelectTrigger className="w-64">
                  <SelectValue placeholder="Filter by property" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Properties</SelectItem>
                  {getUniqueProperties().map((property) => (
                    <SelectItem key={property} value={property}>
                      {property}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Rating Breakdown */}
          <Card>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-1">{getAverageRating().toFixed(1)}</div>
                  <div className="text-sm text-muted-foreground">Overall Rating</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-1">
                    {(
                      filteredReviews
                        .flatMap((r) => r.categories)
                        .filter((c) => c.category === "cleanliness")
                        .reduce((sum, c) => sum + c.rating, 0) /
                        filteredReviews.filter((r) => r.categories.some((c) => c.category === "cleanliness")).length ||
                      0
                    ).toFixed(1)}
                  </div>
                  <div className="text-sm text-muted-foreground">Cleanliness</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-1">
                    {(
                      filteredReviews
                        .flatMap((r) => r.categories)
                        .filter((c) => c.category === "communication")
                        .reduce((sum, c) => sum + c.rating, 0) /
                        filteredReviews.filter((r) => r.categories.some((c) => c.category === "communication"))
                          .length || 0
                    ).toFixed(1)}
                  </div>
                  <div className="text-sm text-muted-foreground">Communication</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-1">
                    {(
                      filteredReviews
                        .flatMap((r) => r.categories)
                        .filter((c) => c.category === "location")
                        .reduce((sum, c) => sum + c.rating, 0) /
                        filteredReviews.filter((r) => r.categories.some((c) => c.category === "location")).length || 0
                    ).toFixed(1)}
                  </div>
                  <div className="text-sm text-muted-foreground">Location</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Individual Reviews */}
          <div className="space-y-4">
            {filteredReviews.map((review) => (
              <Card key={review.id}>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-semibold">
                          {review.guestName.charAt(0)}
                        </div>
                        <div>
                          <div className="font-semibold">{review.guestName}</div>
                          <div className="text-sm text-muted-foreground flex items-center gap-2">
                            <Calendar className="w-3 h-3" />
                            {formatDate(review.submittedAt)}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        {review.overallRating && renderStars(review.overallRating)}
                        <div className="text-sm text-muted-foreground mt-1">
                          <MapPin className="w-3 h-3 inline mr-1" />
                          {review.listingName}
                        </div>
                      </div>
                    </div>

                    <p className="text-foreground leading-relaxed">{review.review}</p>

                    {review.categories.length > 0 && (
                      <div className="flex flex-wrap gap-3 pt-2 border-t">
                        {review.categories.map((category, index) => (
                          <div key={index} className="flex items-center gap-2 text-sm">
                            <span className="capitalize text-muted-foreground">
                              {category.category.replace("_", " ")}:
                            </span>
                            <div className="flex items-center gap-1">
                              <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                              <span className="font-medium">{(category.rating / 2).toFixed(1)}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}

            {filteredReviews.length === 0 && (
              <Card>
                <CardContent className="p-12 text-center">
                  <div className="text-muted-foreground">
                    {reviews.length === 0
                      ? "No reviews available. Try uploading a JSON file with review data."
                      : "No reviews available for the selected property."}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
