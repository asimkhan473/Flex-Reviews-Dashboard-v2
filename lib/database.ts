// Database utility functions for review management
// In production, this would use a proper database connection

export interface DatabaseReview {
  id: number
  external_id: string
  property_id: number
  source: string
  type: string
  status: string
  overall_rating: number | null
  review_text: string
  guest_name: string
  guest_email?: string
  submitted_at: string
  is_selected: boolean
  created_at: string
  updated_at: string
  property_name?: string
  categories?: Array<{
    category: string
    rating: number
  }>
}

// Mock database operations (in production, use a real database)
class MockDatabase {
  private reviews: DatabaseReview[] = [
    {
      id: 1,
      external_id: "7453",
      property_id: 1,
      source: "hostaway",
      type: "host-to-guest",
      status: "published",
      overall_rating: null,
      review_text: "Shane and family are wonderful! Would definitely host again :)",
      guest_name: "Shane Finkelstein",
      submitted_at: "2020-08-21T22:45:14Z",
      is_selected: false,
      created_at: "2024-01-01T00:00:00Z",
      updated_at: "2024-01-01T00:00:00Z",
      property_name: "2B N1 A - 29 Shoreditch Heights",
      categories: [
        { category: "cleanliness", rating: 10 },
        { category: "communication", rating: 10 },
        { category: "respect_house_rules", rating: 10 },
      ],
    },
    {
      id: 2,
      external_id: "7454",
      property_id: 1,
      source: "hostaway",
      type: "guest-to-host",
      status: "published",
      overall_rating: 9,
      review_text:
        "Amazing stay! The apartment was spotless and the location was perfect. Host was very responsive and helpful throughout our stay.",
      guest_name: "Maria Rodriguez",
      submitted_at: "2023-09-15T14:30:22Z",
      is_selected: true,
      created_at: "2024-01-01T00:00:00Z",
      updated_at: "2024-01-01T00:00:00Z",
      property_name: "2B N1 A - 29 Shoreditch Heights",
      categories: [
        { category: "cleanliness", rating: 10 },
        { category: "communication", rating: 9 },
        { category: "location", rating: 10 },
        { category: "value", rating: 8 },
      ],
    },
    // Add more mock reviews as needed
  ]

  async getReviews(filters?: {
    property_id?: number
    source?: string
    status?: string
    is_selected?: boolean
  }): Promise<DatabaseReview[]> {
    let filtered = [...this.reviews]

    if (filters?.property_id) {
      filtered = filtered.filter((r) => r.property_id === filters.property_id)
    }

    if (filters?.source) {
      filtered = filtered.filter((r) => r.source === filters.source)
    }

    if (filters?.status) {
      filtered = filtered.filter((r) => r.status === filters.status)
    }

    if (filters?.is_selected !== undefined) {
      filtered = filtered.filter((r) => r.is_selected === filters.is_selected)
    }

    return filtered
  }

  async getReviewById(id: number): Promise<DatabaseReview | null> {
    return this.reviews.find((r) => r.id === id) || null
  }

  async updateReviewSelection(id: number, isSelected: boolean, selectedBy?: string): Promise<boolean> {
    const reviewIndex = this.reviews.findIndex((r) => r.id === id)
    if (reviewIndex === -1) return false

    this.reviews[reviewIndex] = {
      ...this.reviews[reviewIndex],
      is_selected: isSelected,
      updated_at: new Date().toISOString(),
    }

    return true
  }

  async createReview(reviewData: Omit<DatabaseReview, "id" | "created_at" | "updated_at">): Promise<DatabaseReview> {
    const newReview: DatabaseReview = {
      ...reviewData,
      id: Math.max(...this.reviews.map((r) => r.id)) + 1,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }

    this.reviews.push(newReview)
    return newReview
  }

  async syncHostawayReviews(hostawayReviews: any[]): Promise<{ created: number; updated: number }> {
    let created = 0
    let updated = 0

    if (!Array.isArray(hostawayReviews)) {
      console.error("syncHostawayReviews: Expected array but received:", typeof hostawayReviews, hostawayReviews)
      return { created: 0, updated: 0 }
    }

    for (const hostawayReview of hostawayReviews) {
      if (!hostawayReview || typeof hostawayReview !== "object" || !hostawayReview.id) {
        console.warn("Skipping invalid review object:", hostawayReview)
        continue
      }

      const existingIndex = this.reviews.findIndex(
        (r) => r.external_id === hostawayReview.id.toString() && r.source === "hostaway",
      )

      if (existingIndex === -1) {
        // Create new review
        await this.createReview({
          external_id: hostawayReview.id.toString(),
          property_id: 1, // Would map based on listing name in production
          source: "hostaway",
          type: hostawayReview.type,
          status: hostawayReview.status,
          overall_rating: hostawayReview.rating,
          review_text: hostawayReview.publicReview,
          guest_name: hostawayReview.guestName,
          submitted_at: hostawayReview.submittedAt,
          is_selected: false,
          property_name: hostawayReview.listingName,
          categories: hostawayReview.reviewCategory || [],
        })
        created++
      } else {
        // Update existing review
        this.reviews[existingIndex] = {
          ...this.reviews[existingIndex],
          status: hostawayReview.status,
          overall_rating: hostawayReview.rating,
          review_text: hostawayReview.publicReview,
          updated_at: new Date().toISOString(),
        }
        updated++
      }
    }

    return { created, updated }
  }
}

export const db = new MockDatabase()

// Database connection utilities (for production use)
export async function connectToDatabase() {
  // In production, this would establish a connection to PostgreSQL, MySQL, etc.
  // Example with PostgreSQL:
  // const { Pool } = require('pg')
  // const pool = new Pool({
  //   connectionString: process.env.DATABASE_URL,
  // })
  // return pool
  console.log("Mock database connected")
}

export async function executeQuery(query: string, params?: any[]) {
  // In production, this would execute SQL queries
  // Example:
  // const client = await pool.connect()
  // try {
  //   const result = await client.query(query, params)
  //   return result.rows
  // } finally {
  //   client.release()
  // }
  console.log("Mock query executed:", query, params)
}
