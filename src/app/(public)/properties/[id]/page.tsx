import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { 
  FadeInUp, 
  FadeIn,
  StaggerContainer, 
  StaggerItem, 
  GoldenHorizonRule 
} from '@/components/shared/animations/MotionPatterns';
import { MapPin, Bed, Bath, Square, Check, Heart, Share, ChevronLeft } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function PropertyDetailsPage() {
  return (
    <div className="bg-stone-50 min-h-screen pb-24">
      
      {/* Top Nav / Breadcrumb */}
      <div className="bg-white border-b border-stone-200 py-4 px-6">
        <div className="max-w-[1440px] mx-auto flex justify-between items-center">
          <Link href="/properties" className="text-sm text-stone-500 hover:text-jade-700 flex items-center gap-1 transition-colors">
            <ChevronLeft className="size-4" /> Back to Search
          </Link>
          <div className="flex gap-4">
            <button className="text-stone-500 hover:text-jade-600 transition-colors flex items-center gap-2 text-sm">
              <Share className="size-4" /> Share
            </button>
            <button className="text-stone-500 hover:text-error-600 transition-colors flex items-center gap-2 text-sm">
              <Heart className="size-4" /> Save
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-6 py-8">
        
        {/* Header & Main Info */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-6 mb-8">
          <div>
            <FadeInUp>
              <div className="flex items-center gap-3 mb-3">
                <Badge variant="gold">Premium Listing</Badge>
                <Badge variant="verified">Verified Property</Badge>
              </div>
              <h1 className="text-3xl md:text-5xl font-serif text-jade-950 mb-4">Lakeside Azure Duplex</h1>
              <div className="flex items-center gap-2 text-stone-600 text-lg">
                <MapPin className="size-5 text-jade-600" /> Road 12, Gulshan-2, Dhaka
              </div>
            </FadeInUp>
          </div>
          <FadeInUp delay={0.2} className="text-left md:text-right">
            <div className="text-stone-500 text-sm mb-1 uppercase tracking-wider font-medium">Monthly Rent</div>
            <div className="taka text-jade-700 text-4xl font-semibold">1,80,000</div>
          </FadeInUp>
        </div>

        {/* Image Gallery Grid */}
        <FadeIn delay={0.3} className="grid grid-cols-4 grid-rows-2 gap-4 h-[500px] mb-12 rounded-2xl overflow-hidden">
          <div className="col-span-2 row-span-2 relative">
            <Image src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" alt="Living Room" fill className="object-cover" />
          </div>
          <div className="col-span-1 row-span-1 relative">
            <Image src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Bedroom" fill className="object-cover" />
          </div>
          <div className="col-span-1 row-span-1 relative">
            <Image src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Kitchen" fill className="object-cover" />
          </div>
          <div className="col-span-2 row-span-1 relative">
            <Image src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" alt="Balcony View" fill className="object-cover" />
            <div className="absolute inset-0 bg-jade-950/40 flex items-center justify-center cursor-pointer hover:bg-jade-950/20 transition-all">
              <Button variant="secondary" className="bg-white/90 backdrop-blur">View All 24 Photos</Button>
            </div>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Main Content (Left) */}
          <div className="lg:col-span-2 space-y-12">
            
            {/* Key Features Bar */}
            <FadeInUp delay={0.4} className="bg-white rounded-xl border border-stone-200 p-6 flex flex-wrap justify-around gap-6">
              <div className="text-center">
                <Bed className="size-6 text-jade-600 mx-auto mb-2" />
                <div className="text-xl font-semibold text-stone-900">4</div>
                <div className="text-sm text-stone-500">Bedrooms</div>
              </div>
              <div className="w-px bg-stone-200 hidden md:block" />
              <div className="text-center">
                <Bath className="size-6 text-jade-600 mx-auto mb-2" />
                <div className="text-xl font-semibold text-stone-900">4</div>
                <div className="text-sm text-stone-500">Bathrooms</div>
              </div>
              <div className="w-px bg-stone-200 hidden md:block" />
              <div className="text-center">
                <Square className="size-6 text-jade-600 mx-auto mb-2" />
                <div className="text-xl font-semibold text-stone-900">3,200</div>
                <div className="text-sm text-stone-500">Square Feet</div>
              </div>
            </FadeInUp>

            {/* Description */}
            <FadeInUp delay={0.5}>
              <h2 className="text-2xl font-serif text-jade-950 mb-4">Property Overview</h2>
              <GoldenHorizonRule className="w-16 mb-6" />
              <div className="prose prose-stone max-w-none text-stone-600">
                <p>
                  Experience the pinnacle of luxury living in this stunning lakeside duplex located in the heart of Gulshan-2. 
                  Boasting a sprawling 3,200 sqft layout, this north-facing property ensures ample natural light and a serene 
                  breeze year-round.
                </p>
                <p>
                  The apartment features premium imported fittings, Italian marble flooring in the living areas, and a modern 
                  kitchen fully equipped with high-end appliances. The master suite includes a walk-in closet and a jacuzzi. 
                  Building amenities include a rooftop infinity pool, a state-of-the-art gymnasium, and 24/7 multi-tier security.
                </p>
              </div>
            </FadeInUp>

            {/* Amenities */}
            <FadeInUp delay={0.6}>
              <h2 className="text-2xl font-serif text-jade-950 mb-4">Amenities</h2>
              <GoldenHorizonRule className="w-16 mb-6" />
              <div className="grid grid-cols-2 md:grid-cols-3 gap-y-4 gap-x-8">
                {['Full Generator Backup', 'Central Gas Line', '2 Parking Spots', 'Rooftop Pool', 'Gymnasium', '24/7 Security', 'Servant Quarter', 'Service Elevator', 'CCTV Monitoring'].map((amenity, i) => (
                  <div key={i} className="flex items-center gap-3 text-stone-700">
                    <div className="size-5 rounded-full bg-jade-50 text-jade-600 flex items-center justify-center shrink-0">
                      <Check className="size-3" />
                    </div>
                    {amenity}
                  </div>
                ))}
              </div>
            </FadeInUp>

          </div>

          {/* Sidebar (Right) */}
          <div className="lg:col-span-1 space-y-8">
            
            {/* Mashik Chada (Monthly Dues) Breakdown */}
            <FadeInUp delay={0.7}>
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-serif text-jade-950 mb-4">Mashik Chada Breakdown</h3>
                  <div className="space-y-1">
                    <div className="mashik-row">
                      <span className="mashik-label">Base Rent</span>
                      <span className="mashik-amount taka">1,50,000</span>
                    </div>
                    <div className="mashik-row">
                      <span className="mashik-label">Service Charge (Society)</span>
                      <span className="mashik-amount taka">15,000</span>
                    </div>
                    <div className="mashik-row">
                      <span className="mashik-label">Water & Sewerage (WASA)</span>
                      <span className="mashik-amount taka">2,500</span>
                    </div>
                    <div className="mashik-row">
                      <span className="mashik-label">Gas (Titas)</span>
                      <span className="mashik-amount taka">1,080</span>
                    </div>
                    <div className="mashik-row border-b-0 pb-0">
                      <span className="mashik-label">Electricity (DESCO)</span>
                      <span className="text-sm text-stone-500 italic">As per meter</span>
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t-2 border-stone-800">
                    <div className="mashik-total">
                      <span>Total Estimated</span>
                      <span className="taka text-jade-700 text-xl">1,68,580</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </FadeInUp>

            {/* Contact Agent Form */}
            <FadeInUp delay={0.8}>
              <Card className="bg-jade-950 text-white border-0">
                <CardContent className="p-6">
                  <h3 className="text-xl font-serif text-gold-400 mb-2">Interested?</h3>
                  <p className="text-jade-200 text-sm mb-6">Contact our verified agent for a viewing or more details.</p>
                  
                  <form className="space-y-4">
                    <div>
                      <Input placeholder="Your Name" className="bg-jade-900 border-jade-800 text-white placeholder:text-jade-400 focus:border-gold-500" />
                    </div>
                    <div>
                      <Input placeholder="Phone Number" type="tel" className="bg-jade-900 border-jade-800 text-white placeholder:text-jade-400 focus:border-gold-500" />
                    </div>
                    <div>
                      <Textarea placeholder="I'm interested in the Lakeside Azure Duplex..." className="bg-jade-900 border-jade-800 text-white placeholder:text-jade-400 focus:border-gold-500 resize-none h-24" />
                    </div>
                    <Button variant="gold" className="w-full">
                      Request Details
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </FadeInUp>

          </div>

        </div>
      </div>
    </div>
  );
}
