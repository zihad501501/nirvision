'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import Image from 'next/image';
import { MapPin } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { TiltCard } from '@/components/shared/animations/MotionPatterns';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const properties = [
  {
    title: 'Lakeside Azure Duplex',
    location: 'Gulshan-2, Dhaka',
    rent: '৳ 1,80,000',
    sqft: '3,200',
    beds: 4,
    baths: 4,
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    badge: 'Premium',
    badgeColor: 'gold'
  },
  {
    title: 'Serene Height Apartment',
    location: 'Banani DOHS, Dhaka',
    rent: '৳ 1,20,000',
    sqft: '2,400',
    beds: 3,
    baths: 3,
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    badge: 'Verified',
    badgeColor: 'jade'
  },
  {
    title: 'Lakeview Penthouse',
    location: 'Dhanmondi, Dhaka',
    rent: '৳ 1,50,000',
    sqft: '2,800',
    beds: 4,
    baths: 4,
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    badge: 'Exclusive',
    badgeColor: 'gold'
  }
];

export function GsapFeaturedProperties() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(() => {
    // Staggered fade and slide up for the cards
    gsap.from(cardsRef.current, {
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse',
      },
      y: 100,
      opacity: 0,
      duration: 1.2,
      stagger: 0.2,
      ease: 'power3.out',
    });

    // Subtly parallax the images inside the cards
    cardsRef.current.forEach((card) => {
      if (!card) return;
      const img = card.querySelector('.parallax-img');
      if (img) {
        gsap.to(img, {
          yPercent: 15,
          ease: 'none',
          scrollTrigger: {
            trigger: card,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    });
  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 relative z-10">
      {properties.map((prop, i) => (
        <div key={i} ref={(el) => { cardsRef.current[i] = el; }}>
          <TiltCard>
            <Card className="group bg-white/80 dark:bg-stone-900/50 backdrop-blur-md border-stone-200 dark:border-white/10 hover:border-gold-500/50 dark:hover:border-gold-500/50 transition-colors overflow-hidden h-full shadow-lg dark:shadow-none">
              <div className="relative h-72 overflow-hidden">
                <Image 
                  src={prop.image} 
                  alt={prop.title}
                  fill
                  className="parallax-img object-cover scale-110 group-hover:scale-[1.15] transition-transform duration-1000 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 dark:from-stone-900 via-transparent to-transparent opacity-80" />
                <div className="absolute top-4 left-4">
                  {prop.badgeColor === 'gold' ? (
                    <Badge variant="gold" className="bg-gold-500 text-stone-950 font-semibold shadow-lg">{prop.badge}</Badge>
                  ) : (
                    <Badge variant="verified" className="bg-jade-500/90 dark:bg-jade-500/20 text-white dark:text-jade-300 border border-jade-400 dark:border-jade-500/50 backdrop-blur-md">{prop.badge}</Badge>
                  )}
                </div>
              </div>
              <CardContent className="p-8 relative">
                <div className={`flex items-center gap-2 text-sm mb-4 font-medium tracking-wide uppercase ${prop.badgeColor === 'gold' ? 'text-gold-600 dark:text-gold-400' : 'text-jade-600 dark:text-jade-400'}`}>
                  <MapPin className="size-4" /> {prop.location}
                </div>
                <h3 className={`text-3xl font-serif text-stone-950 dark:text-white mb-6 transition-colors ${prop.badgeColor === 'gold' ? 'group-hover:text-gold-600 dark:group-hover:text-gold-300' : 'group-hover:text-jade-600 dark:group-hover:text-jade-300'}`}>{prop.title}</h3>
                <div className="flex justify-between items-end border-t border-stone-100 dark:border-white/10 pt-6 transition-colors">
                  <div>
                    <div className="text-stone-500 dark:text-stone-500 text-sm mb-1">Monthly Rent</div>
                    <div className={`${prop.badgeColor === 'gold' ? 'text-gold-600 dark:text-gold-400' : 'text-stone-900 dark:text-white'} text-2xl font-serif transition-colors`}>{prop.rent}</div>
                  </div>
                  <div className="text-right text-sm text-stone-500 dark:text-stone-400 space-y-1 transition-colors">
                    <div>{prop.sqft} Sqft</div>
                    <div>{prop.beds} Beds • {prop.baths} Baths</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TiltCard>
        </div>
      ))}
    </div>
  );
}
