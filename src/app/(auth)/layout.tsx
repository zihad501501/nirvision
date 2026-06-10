import Image from 'next/image';
import Link from 'next/link';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex">
      {/* Left Form Side */}
      <div className="flex-1 flex flex-col bg-white">
        
        {/* Simple Header */}
        <div className="p-8">
          <Link href="/" className="inline-flex items-center gap-2">
            <div className="size-8 bg-jade-700 rounded flex items-center justify-center">
              <span className="font-serif text-white text-xl leading-none">N</span>
            </div>
            <span className="font-serif text-xl font-medium tracking-tight text-stone-900">
              NirVision
            </span>
          </Link>
        </div>

        {/* Auth Content */}
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="w-full max-w-md">
            {children}
          </div>
        </div>
      </div>

      {/* Right Image Side (Hidden on Mobile) */}
      <div className="hidden lg:flex flex-1 relative bg-jade-950 items-center justify-center overflow-hidden">
        <Image 
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
          alt="Luxury Property" 
          fill 
          className="object-cover opacity-60 mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-jade-950 via-transparent to-transparent" />
        
        <div className="relative z-10 max-w-lg text-center px-12">
          <h2 className="text-4xl font-serif text-white mb-6">See Beyond Property</h2>
          <p className="text-jade-100 text-lg font-light leading-relaxed">
            The premier real estate management system bringing trust and transparency to the Bangladesh market.
          </p>
        </div>
      </div>
    </div>
  );
}
