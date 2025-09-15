export interface ReviewCategory {
  category: string
  rating: number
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
  isSelected?: boolean
}

export interface ReviewFilters {
  listing?: string
  status?: string
  type?: string
  rating?: number
  dateFrom?: string
  dateTo?: string
}
