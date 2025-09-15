"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"

const DatabaseIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"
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

const CheckCircleIcon = () => (
  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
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

const SyncIcon = () => (
  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
  </svg>
)

export function DatabaseManagement() {
  const [syncing, setSyncing] = useState(false)
  const [syncResult, setSyncResult] = useState<{
    success: boolean
    message: string
    result?: { created: number; updated: number }
  } | null>(null)

  const syncReviews = async (source: string) => {
    setSyncing(true)
    setSyncResult(null)

    try {
      const response = await fetch("/api/reviews/sync", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ source }),
      })

      const data = await response.json()
      setSyncResult(data)
    } catch (error) {
      setSyncResult({
        success: false,
        message: "Network error occurred during sync",
      })
    } finally {
      setSyncing(false)
    }
  }

  return (
    <div className="space-y-6">
      <Card className="border-stone-200 shadow-sm bg-white">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-emerald-800">
            <DatabaseIcon />
            Database Management
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <h4 className="font-medium text-emerald-800">Hostaway Integration</h4>
              <p className="text-sm text-stone-600">
                Sync reviews from Hostaway API and store them in the database for persistent management.
              </p>
              <Button
                onClick={() => syncReviews("hostaway")}
                disabled={syncing}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white"
              >
                {syncing ? <RefreshIcon /> : <SyncIcon />}
                <span className="ml-2">Sync Hostaway Reviews</span>
              </Button>
            </div>

            <div className="space-y-3">
              <h4 className="font-medium text-emerald-800">Google Reviews</h4>
              <p className="text-sm text-stone-600">
                Sync reviews from Google Places API. Limited to 5 reviews per property due to API constraints.
              </p>
              <Button
                onClick={() => syncReviews("google")}
                disabled={syncing}
                variant="outline"
                className="w-full border-stone-200 text-stone-700 hover:bg-stone-50"
              >
                {syncing ? <RefreshIcon /> : <SyncIcon />}
                <span className="ml-2">Sync Google Reviews</span>
              </Button>
            </div>
          </div>

          {syncResult && (
            <Alert variant={syncResult.success ? "default" : "destructive"}>
              {syncResult.success ? <CheckCircleIcon /> : <AlertCircleIcon />}
              <AlertDescription>
                {syncResult.message}
                {syncResult.result && (
                  <div className="mt-2 flex gap-2">
                    <Badge variant="secondary" className="bg-stone-100 text-stone-700">
                      Created: {syncResult.result.created}
                    </Badge>
                    <Badge variant="secondary" className="bg-stone-100 text-stone-700">
                      Updated: {syncResult.result.updated}
                    </Badge>
                  </div>
                )}
              </AlertDescription>
            </Alert>
          )}

          <div className="pt-4 border-t border-stone-200">
            <h4 className="font-medium mb-2 text-emerald-800">Database Schema</h4>
            <p className="text-sm text-stone-600 mb-3">
              The database includes tables for properties, reviews, review categories, and review selections.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs">
              <Badge variant="outline" className="border-stone-200 text-stone-600">
                properties
              </Badge>
              <Badge variant="outline" className="border-stone-200 text-stone-600">
                reviews
              </Badge>
              <Badge variant="outline" className="border-stone-200 text-stone-600">
                review_categories
              </Badge>
              <Badge variant="outline" className="border-stone-200 text-stone-600">
                review_selections
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
