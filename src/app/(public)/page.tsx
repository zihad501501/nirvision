import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  FadeInUp, 
  StaggerContainer, 
  StaggerItem, 
  GoldenHorizonRule,
  TiltCard
} from '@/components/shared/animations/MotionPatterns';
import { Search, MapPin, Building, Activity } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { Hero3D } from '@/components/public/Hero3D';
import { AnimatedBlob } from '@/components/shared/animations/AnimatedBlob';
import { GsapFeaturedProperties } from '@/components/public/GsapFeaturedProperties';
import { MagneticWrapper } from '@/components/shared/animations/MagneticWrapper';

export default async function HomePage() {
  // Artificial delay to guarantee the cinematic loading screen is fully visible
  await new Promise((resolve) => setTimeout(resolve, 1500));

  return (
    <div className="flex flex-col min-h-screen bg-stone-50 dark:bg-stone-950 text-stone-900 dark:text-stone-300 selection:bg-gold-500/30 transition-colors duration-500">
      
      {/* 3D Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-stone-100 dark:bg-aurora transition-colors duration-500">
        <Hero3D />
        
        <div className="absolute inset-0 z-0 bg-gradient-to-b from-stone-50/50 via-stone-50/80 to-stone-50 dark:from-transparent dark:via-jade-950/20 dark:to-stone-950" />

        <div className="relative z-10 text-center max-w-4xl px-6 pointer-events-auto">
          <FadeInUp delay={0.2}>
            <Badge variant="gold" className="mb-6 font-serif tracking-widest text-sm py-1.5 px-4 backdrop-blur-md bg-gold-100/80 dark:bg-gold-950/40 border border-gold-500/30 dark:border-gold-500/50 shadow-[0_0_15px_rgba(246,206,98,0.2)] text-gold-800 dark:text-gold-200">
              AWWWARDS LEVEL REAL ESTATE
            </Badge>
          </FadeInUp>
          
          <FadeInUp delay={0.4}>
            <h1 className="text-6xl md:text-8xl font-serif text-stone-950 dark:text-white leading-tight mb-6 drop-shadow-sm dark:drop-shadow-2xl">
              Experience <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-600 to-gold-400 dark:from-gold-400 dark:to-gold-200">Luxury</span>
            </h1>
          </FadeInUp>
          
          <FadeInUp delay={0.6}>
            <p className="text-lg md:text-2xl text-stone-600 dark:text-jade-50/80 max-w-2xl mx-auto mb-10 font-light drop-shadow-sm dark:drop-shadow-lg">
              Elevating the standard of living with cinematic 3D property exploration across Bangladesh.
            </p>
          </FadeInUp>
          
          <FadeInUp delay={0.8} className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <MagneticWrapper>
              <Button variant="gold" size="xl" asChild className="w-full sm:w-auto relative group overflow-hidden">
                <Link href="/properties">
                  <span className="relative z-10">Explore Listings</span>
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                </Link>
              </Button>
            </MagneticWrapper>
            <MagneticWrapper>
              <Button variant="outline" size="xl" asChild className="w-full sm:w-auto bg-white/50 dark:bg-white/5 text-stone-900 dark:text-white border-stone-200 dark:border-white/20 hover:bg-stone-100 dark:hover:bg-white/10 backdrop-blur-xl transition-all shadow-sm dark:shadow-[0_4px_30px_rgba(0,0,0,0.1)]">
                <Link href="/services">
                  Our Services
                </Link>
              </Button>
            </MagneticWrapper>
          </FadeInUp>
        </div>
      </section>

      {/* Glassmorphic Quick Search */}
      <section className="relative z-20 -mt-20 max-w-5xl mx-auto px-6 w-full">
        <FadeInUp delay={1.0}>
          <div className="bg-white/80 dark:bg-stone-900/60 backdrop-blur-2xl rounded-2xl shadow-xl dark:shadow-2xl border border-stone-200 dark:border-white/10 p-4 md:p-8 flex flex-col md:flex-row items-center gap-4 transition-colors duration-500">
            <div className="flex-1 w-full relative">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-gold-600 dark:text-gold-400" />
              <input type="text" placeholder="Location (e.g. Gulshan)" className="w-full h-14 pl-12 pr-4 bg-stone-50 dark:bg-black/40 border border-stone-200 dark:border-white/10 rounded-xl focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-all text-stone-900 dark:text-white placeholder:text-stone-400 dark:placeholder:text-stone-500" />
            </div>
            <div className="flex-1 w-full relative">
              <Building className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-gold-600 dark:text-gold-400" />
              <select className="w-full h-14 pl-12 pr-4 bg-stone-50 dark:bg-black/40 border border-stone-200 dark:border-white/10 rounded-xl focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-all text-stone-900 dark:text-white appearance-none">
                <option value="" className="bg-white dark:bg-stone-900">Property Type</option>
                <option value="apartment" className="bg-white dark:bg-stone-900">Luxury Apartment</option>
                <option value="commercial" className="bg-white dark:bg-stone-900">Commercial Space</option>
                <option value="duplex" className="bg-white dark:bg-stone-900">Duplex</option>
              </select>
            </div>
            <Button variant="gold" size="xl" className="w-full md:w-auto px-10 shrink-0">
              <Search className="size-5 mr-2" />
              Search
            </Button>
          </div>
        </FadeInUp>
      </section>

      {/* Featured Properties */}
      <section className="py-32 px-6 max-w-[1440px] mx-auto w-full bg-stone-50 dark:bg-stone-950 relative overflow-hidden transition-colors duration-500">
        {/* Dynamic Morphing Blob Background */}
        <AnimatedBlob className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] text-jade-100 dark:text-jade-900/30 blur-[60px] pointer-events-none transition-colors duration-500" />

        <div className="text-center mb-20 relative z-10">
          <h2 className="text-5xl font-serif text-stone-950 dark:text-white mb-6 transition-colors">Featured Listings</h2>
          <div className="w-24 h-1 mx-auto bg-gradient-to-r from-gold-500 to-gold-400 dark:from-gold-600 dark:to-gold-400 rounded-full shadow-[0_0_10px_rgba(246,206,98,0.5)]" />
        </div>

        <GsapFeaturedProperties />

        <div className="mt-20 text-center relative z-10">
          <Button variant="gold" size="xl" className="px-12 shadow-[0_0_20px_rgba(246,206,98,0.2)] hover:shadow-[0_0_35px_rgba(246,206,98,0.4)] transition-all" asChild>
            <Link href="/properties">View All Properties</Link>
          </Button>
        </div>
      </section>

      {/* Services BD Context */}
      <section className="bg-jade-50 dark:bg-jade-950 py-32 border-t border-jade-100 dark:border-white/5 relative overflow-hidden transition-colors duration-500">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-jade-200/50 dark:bg-jade-800/30 blur-[150px] rounded-full pointer-events-none transition-colors duration-500" />
        
        <div className="max-w-[1440px] mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            
            <div>
              <FadeInUp>
                <h2 className="text-5xl font-serif text-stone-950 dark:text-white mb-6 leading-tight transition-colors">Designed for the Bangladesh Market</h2>
                <GoldenHorizonRule className="w-32 mb-10 opacity-70 dark:opacity-100" />
                <p className="text-stone-700 dark:text-stone-300 text-xl mb-12 leading-relaxed font-light transition-colors">
                  We understand that property management in Dhaka comes with unique challenges. From transparent <span className="text-gold-600 dark:text-gold-400 italic font-medium">Mashik Chada</span> breakdowns to verified NID tenant screening, NirVision provides absolute peace of mind for both landlords and tenants.
                </p>
              </FadeInUp>

              <StaggerContainer className="space-y-10">
                
                <StaggerItem>
                  <div className="flex gap-6 group">
                    <div className="size-16 rounded-2xl bg-white dark:bg-jade-900/50 border border-jade-200 dark:border-jade-700 text-jade-600 dark:text-jade-400 flex items-center justify-center shrink-0 group-hover:bg-jade-100 dark:group-hover:bg-jade-800 group-hover:text-gold-600 dark:group-hover:text-gold-400 transition-colors shadow-sm dark:shadow-inner">
                      <Activity className="size-7" />
                    </div>
                    <div>
                      <h4 className="text-2xl font-serif text-stone-950 dark:text-white mb-2 transition-colors">Transparent Utilities & Chada</h4>
                      <p className="text-stone-600 dark:text-stone-400 text-lg font-light leading-relaxed transition-colors">Clear breakdowns of base rent, gas, water, electricity, and society fees. No hidden costs.</p>
                    </div>
                  </div>
                </StaggerItem>

                <StaggerItem>
                  <div className="flex gap-6 group">
                    <div className="size-16 rounded-2xl bg-white dark:bg-gold-950/50 border border-gold-200 dark:border-gold-900 text-gold-600 dark:text-gold-500 flex items-center justify-center shrink-0 group-hover:bg-gold-50 dark:group-hover:bg-gold-900 group-hover:text-gold-700 dark:group-hover:text-gold-300 transition-colors shadow-sm dark:shadow-inner">
                      <Search className="size-7" />
                    </div>
                    <div>
                      <h4 className="text-2xl font-serif text-stone-950 dark:text-white mb-2 transition-colors">Verified Tenant Screening</h4>
                      <p className="text-stone-600 dark:text-stone-400 text-lg font-light leading-relaxed transition-colors">Seamless integration with local verification standards ensuring high-quality, reliable tenants.</p>
                    </div>
                  </div>
                </StaggerItem>

              </StaggerContainer>
            </div>

            <FadeInUp delay={0.4} className="relative h-[700px] rounded-3xl overflow-hidden shadow-2xl dark:shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-stone-200 dark:border-white/10 group transition-all duration-500">
              <Image 
                src="https://images.unsplash.com/photo-1554469384-e58fac16e23a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Modern Office" 
                fill 
                className="object-cover group-hover:scale-105 transition-transform duration-1000 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/40 dark:from-black dark:via-black/40 to-transparent flex flex-col justify-end p-12 transition-colors duration-500">
                <div className="w-12 h-1 bg-gold-500 mb-6" />
                <h3 className="text-4xl font-serif text-white mb-4">Trust & Transparency</h3>
                <p className="text-stone-200 dark:text-stone-300 text-xl font-light transition-colors">Our core philosophy for the local market.</p>
              </div>
            </FadeInUp>

          </div>
        </div>
      </section>

    </div>
  );
}
