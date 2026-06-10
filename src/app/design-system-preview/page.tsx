import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function DesignSystemPreview() {
  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 p-12 font-sans space-y-16">
      <div className="max-w-5xl mx-auto space-y-16">
        
        <header className="space-y-4">
          <h1 className="text-4xl font-serif font-medium text-jade-900">NirVision Design System</h1>
          <p className="text-lg text-stone-600">See Beyond Property — Luxury Real Estate × Modern SaaS</p>
          <div className="h-0.5 w-24 bg-gradient-to-r from-gold-600 to-gold-400 rounded-full" />
        </header>

        {/* Buttons */}
        <section className="space-y-6">
          <h2 className="text-2xl font-serif text-jade-800 border-b border-stone-200 pb-2">Buttons</h2>
          <div className="flex flex-wrap gap-4 items-center">
            <Button variant="default">Primary Action</Button>
            <Button variant="gold">Premium Action</Button>
            <Button variant="secondary">Secondary Action</Button>
            <Button variant="outline">Outline Action</Button>
            <Button variant="ghost">Ghost Action</Button>
            <Button variant="ghost-neutral">Neutral Ghost</Button>
            <Button variant="danger">Danger Action</Button>
          </div>
          <div className="flex flex-wrap gap-4 items-center">
            <Button size="sm">Small</Button>
            <Button size="default">Default</Button>
            <Button size="lg">Large</Button>
            <Button size="xl">Extra Large</Button>
          </div>
        </section>

        {/* Badges */}
        <section className="space-y-6">
          <h2 className="text-2xl font-serif text-jade-800 border-b border-stone-200 pb-2">Badges</h2>
          <div className="flex flex-wrap gap-4 items-center">
            <Badge variant="jade">Jade Badge</Badge>
            <Badge variant="gold">Gold Badge</Badge>
            <Badge variant="outline">Outline Badge</Badge>
            <Badge variant="verified">Verified</Badge>
            <Badge variant="occupied">Occupied</Badge>
            <Badge variant="vacant">Vacant</Badge>
          </div>
        </section>

        {/* Inputs */}
        <section className="space-y-6">
          <h2 className="text-2xl font-serif text-jade-800 border-b border-stone-200 pb-2">Inputs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl">
            <div className="space-y-1.5">
              <label className="input-label">Property Title</label>
              <Input placeholder="e.g. Gulshan Lakeview Apartment" />
            </div>
            <div className="space-y-1.5">
              <label className="input-label">Rent Amount</label>
              <Input type="number" placeholder="৳ 1,20,000" />
            </div>
            <div className="space-y-1.5 md:col-span-2">
              <label className="input-label">Description (Bangla Supported)</label>
              <textarea className="textarea-base font-bengali" placeholder="প্রপার্টির বিস্তারিত বিবরণ..." />
            </div>
          </div>
        </section>

        {/* Cards */}
        <section className="space-y-6">
          <h2 className="text-2xl font-serif text-jade-800 border-b border-stone-200 pb-2">Cards</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <Card variant="default">
              <CardHeader>
                <CardTitle>Standard Card</CardTitle>
                <CardDescription>Default presentation for standard content.</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-stone-600">This uses the standard card style with subtle borders and very light shadows.</p>
              </CardContent>
              <CardFooter>
                <Button variant="ghost-neutral" size="sm" className="w-full">View Details</Button>
              </CardFooter>
            </Card>

            <Card variant="hover">
              <CardHeader>
                <CardTitle>Hover Card</CardTitle>
                <CardDescription>Interactive presentation.</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-stone-600">Hover over this card to see the enhanced shadow and slight upward lift animation.</p>
              </CardContent>
              <CardFooter>
                <Button variant="secondary" size="sm" className="w-full">Interact</Button>
              </CardFooter>
            </Card>

            <Card variant="featured">
              <CardHeader>
                <Badge variant="gold" className="w-fit mb-4">Premium Listing</Badge>
                <CardTitle className="text-white">Featured Card</CardTitle>
                <CardDescription className="text-jade-100">For premium content and properties.</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-jade-50">Uses the dark jade background with gold accents to signify high value.</p>
                <div className="mt-6 font-serif text-3xl font-light text-gold-400">৳ 2.5 Crore</div>
              </CardContent>
              <CardFooter className="bg-jade-950/50 border-t border-jade-800">
                <Button variant="gold" size="sm" className="w-full">Contact Agent</Button>
              </CardFooter>
            </Card>

          </div>
        </section>

        {/* BD Specific UI */}
        <section className="space-y-6">
          <h2 className="text-2xl font-serif text-jade-800 border-b border-stone-200 pb-2">BD-Specific Elements</h2>
          <Card className="max-w-md">
            <CardHeader>
              <CardTitle>Mashik Chada (Monthly Dues)</CardTitle>
              <CardDescription>Breakdown of monthly apartment costs</CardDescription>
            </CardHeader>
            <CardContent className="space-y-0">
              <div className="mashik-row">
                <span className="mashik-label">Base Rent</span>
                <span className="mashik-amount">৳ 45,000</span>
              </div>
              <div className="mashik-row">
                <span className="mashik-label">Service Charge</span>
                <span className="mashik-amount">৳ 5,000</span>
              </div>
              <div className="mashik-row">
                <span className="mashik-label">Water Bill</span>
                <span className="mashik-amount">৳ 1,000</span>
              </div>
              <div className="mashik-total mt-2 pt-4 border-t-2 border-stone-200">
                <span>Total Payable</span>
                <span className="text-jade-700">৳ 51,000</span>
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="primary" className="w-full">Pay Now with bKash</Button>
            </CardFooter>
          </Card>
        </section>
        
      </div>
    </div>
  )
}
