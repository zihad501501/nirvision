import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { 
  FadeInUp, 
  StaggerContainer, 
  StaggerItem, 
  TiltCard 
} from '@/components/shared/animations/MotionPatterns';
import { Search, MapPin, SlidersHorizontal } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const mockProperties = [
  { id: '1', title: 'Lakeside Azure Duplex', location: 'Gulshan-2, Dhaka', rent: '1,80,000', size: '3,200', beds: 4, type: 'Premium', img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80' },
  { id: '2', title: 'Serene Height Apartment', location: 'Banani DOHS, Dhaka', rent: '1,20,000', size: '2,400', beds: 3, type: 'Verified', img: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80' },
  { id: '3', title: 'Lakeview Penthouse', location: 'Dhanmondi, Dhaka', rent: '1,50,000', size: '2,800', beds: 4, type: 'Standard', img: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80' },
  { id: '4', title: 'Baridhara Embassy Suite', location: 'Baridhara, Dhaka', rent: '2,50,000', size: '4,000', beds: 5, type: 'Premium', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80' },
  { id: '5', title: 'Uttara Modern Flat', location: 'Uttara Sector 4, Dhaka', rent: '65,000', size: '1,800', beds: 3, type: 'Verified', img: 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80' },
  { id: '6', title: 'Bashundhara Executive', location: 'Bashundhara R/A, Dhaka', rent: '85,000', size: '2,200', beds: 3, type: 'Standard', img: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80' },
];

export default function PropertiesSearchPage() {
  return (
    <div className="bg-transparent min-h-screen pb-24 pt-24 relative z-10">
      
      {/* Search Header */}
      <div className="bg-white/80 dark:bg-stone-950/80 backdrop-blur-xl border-b border-stone-200 dark:border-white/5 py-12 px-6 shadow-sm dark:shadow-none transition-colors">
        <div className="max-w-[1440px] mx-auto">
          <FadeInUp>
            <h1 className="text-3xl md:text-5xl font-serif text-stone-900 dark:text-white mb-8 tracking-wide">
              Curated Estates
            </h1>
          </FadeInUp>
          
          <FadeInUp delay={0.2} className="bg-stone-50/50 dark:bg-white/5 rounded-2xl p-6 border border-stone-100 dark:border-white/10 flex flex-col md:flex-row gap-4 items-end backdrop-blur-md">
            <div className="flex-1 w-full space-y-2">
              <label className="text-sm font-medium text-stone-600 dark:text-stone-300">Location</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-stone-400 dark:text-stone-500" />
                <input type="text" placeholder="Enter area, e.g., Gulshan" className="w-full h-11 pl-10 pr-4 bg-white dark:bg-stone-900 border border-stone-200 dark:border-white/10 rounded-lg focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-all text-stone-900 dark:text-white placeholder:text-stone-400 dark:placeholder:text-stone-600" />
              </div>
            </div>

            <div className="flex-1 w-full space-y-2">
              <label className="text-sm font-medium text-stone-600 dark:text-stone-300">Property Type</label>
              <Select>
                <SelectTrigger className="w-full h-11 bg-white dark:bg-stone-900 border-stone-200 dark:border-white/10 text-stone-900 dark:text-white">
                  <SelectValue placeholder="All Types" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="apartment">Apartment</SelectItem>
                  <SelectItem value="commercial">Commercial</SelectItem>
                  <SelectItem value="duplex">Duplex</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex-1 w-full space-y-2">
              <label className="text-sm font-medium text-stone-600 dark:text-stone-300">Max Rent (Taka)</label>
              <Select>
                <SelectTrigger className="w-full h-11 bg-white dark:bg-stone-900 border-stone-200 dark:border-white/10 text-stone-900 dark:text-white">
                  <SelectValue placeholder="Any Price" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="any">Any Price</SelectItem>
                  <SelectItem value="50000">Up to 50,000</SelectItem>
                  <SelectItem value="100000">Up to 1,00,000</SelectItem>
                  <SelectItem value="200000">Up to 2,00,000</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button variant="outline" className="h-11 px-4 dark:border-white/20 dark:text-stone-200 dark:hover:bg-white/10">
              <SlidersHorizontal className="size-4 mr-2" />
              More Filters
            </Button>
            
            <Button variant="gold" className="h-11 px-8 shadow-[0_0_15px_rgba(246,206,98,0.2)]">
              <Search className="size-4 mr-2" />
              Search
            </Button>
          </FadeInUp>
        </div>
      </div>

      {/* Results Grid */}
      <div className="max-w-[1440px] mx-auto px-6 py-12 relative z-10">
        <div className="flex justify-between items-center mb-12">
          <p className="text-stone-600 dark:text-stone-400 text-sm">Showing <span className="font-semibold text-stone-900 dark:text-white">24</span> exclusive properties</p>
          <div className="flex items-center gap-2 text-sm">
            <span className="text-stone-500 dark:text-stone-400">Sort by:</span>
            <Select defaultValue="newest">
              <SelectTrigger className="w-[140px] h-9 bg-transparent border-0 font-medium text-stone-900 dark:text-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest First</SelectItem>
                <SelectItem value="price_low">Price: Low to High</SelectItem>
                <SelectItem value="price_high">Price: High to Low</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-8">
          {mockProperties.map((property) => (
            <StaggerItem key={property.id}>
              <Link href={`/properties/${property.id}`} className="block h-full">
                <TiltCard className="h-full">
                  <Card variant="glass" className="h-full bg-white/60 dark:bg-stone-950/40 backdrop-blur-xl border border-stone-200/50 dark:border-white/10 shadow-xl dark:shadow-[0_8px_30px_rgb(0,0,0,0.4)]">
                    <div className="relative h-72 overflow-hidden rounded-t-xl">
                      <Image 
                        src={property.img} 
                        alt={property.title}
                        fill
                        className="object-cover transition-transform duration-1000 ease-out hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />
                      <div className="absolute top-4 left-4 z-10">
                        {property.type === 'Premium' && <Badge variant="gold">Premium</Badge>}
                        {property.type === 'Verified' && <Badge variant="verified">Verified</Badge>}
                      </div>
                    </div>
                    <CardContent className="p-6 relative z-10">
                      <div className="flex items-center gap-2 text-stone-600 dark:text-stone-300 text-sm mb-3 font-medium">
                        <MapPin className="size-4 text-gold-500" /> {property.location}
                      </div>
                      <h3 className="text-2xl font-serif text-stone-900 dark:text-white mb-4 tracking-wide">{property.title}</h3>
                      <div className="flex justify-between items-end border-t border-stone-200 dark:border-white/10 pt-4">
                        <div>
                          <div className="text-stone-500 dark:text-stone-400 text-xs tracking-widest uppercase mb-1">Monthly Rent</div>
                          <div className="taka text-gold-600 dark:text-gold-400 text-xl font-semibold">{property.rent}</div>
                        </div>
                        <div className="text-right text-sm text-stone-600 dark:text-stone-400 font-medium space-y-1">
                          <div>{property.size} Sqft</div>
                          <div>{property.beds} Beds</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </TiltCard>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <div className="mt-20 flex justify-center">
          <Button variant="outline" className="px-8 dark:border-white/20 dark:text-stone-200 dark:hover:bg-white/10">
            Load More Estates
          </Button>
        </div>
      </div>
      
    </div>
  );
}
