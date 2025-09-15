import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart3, Users, Star, Settings } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto p-6">
        {/* Header */}
        <div className="text-center py-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">the flex. Reviews</h1>
          <p className="text-xl text-muted-foreground mb-8">
            Manage and showcase your property reviews with confidence
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/dashboard">
              <Button size="lg" className="bg-primary">
                <Settings className="w-5 h-5 mr-2" />
                Manager Dashboard
              </Button>
            </Link>
            <Link href="/reviews">
              <Button variant="outline" size="lg">
                <Star className="w-5 h-5 mr-2" />
                View Reviews
              </Button>
            </Link>
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card>
            <CardHeader>
              <BarChart3 className="w-8 h-8 text-primary mb-2" />
              <CardTitle>Analytics Dashboard</CardTitle>
              <CardDescription>Track performance metrics and trends across all your properties</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Get insights into rating distributions, monthly trends, and property performance.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Users className="w-8 h-8 text-primary mb-2" />
              <CardTitle>Review Management</CardTitle>
              <CardDescription>Filter, sort, and select reviews for public display</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Easily manage which reviews appear on your public property pages.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Star className="w-8 h-8 text-primary mb-2" />
              <CardTitle>Public Display</CardTitle>
              <CardDescription>Showcase selected reviews on your property pages</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Display curated reviews that highlight your properties' best features.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
