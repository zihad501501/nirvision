import Link from 'next/link';

export function PublicFooter() {
  return (
    <footer className="bg-jade-950 text-jade-50 pt-16 pb-8 border-t border-jade-900">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          <div className="col-span-1 md:col-span-1 space-y-6">
            <Link href="/" className="group flex items-center gap-2">
              <div className="size-8 bg-gold-500 rounded flex items-center justify-center">
                <span className="font-serif text-jade-950 text-xl leading-none">N</span>
              </div>
              <span className="font-serif text-2xl font-medium tracking-tight text-white">
                NirVision
              </span>
            </Link>
            <p className="text-jade-200 text-sm leading-relaxed max-w-xs">
              See Beyond Property. The premier luxury real estate management system designed specifically for the Bangladesh market.
            </p>
          </div>

          <div>
            <h4 className="text-gold-400 font-serif font-medium mb-6 text-lg tracking-wide">Properties</h4>
            <ul className="space-y-3">
              <li><FooterLink href="/properties?location=Gulshan">Gulshan Area</FooterLink></li>
              <li><FooterLink href="/properties?location=Banani">Banani</FooterLink></li>
              <li><FooterLink href="/properties?location=Dhanmondi">Dhanmondi</FooterLink></li>
              <li><FooterLink href="/properties?type=Commercial">Commercial Spaces</FooterLink></li>
            </ul>
          </div>

          <div>
            <h4 className="text-gold-400 font-serif font-medium mb-6 text-lg tracking-wide">Company</h4>
            <ul className="space-y-3">
              <li><FooterLink href="/about">About Us</FooterLink></li>
              <li><FooterLink href="/services">Our Services</FooterLink></li>
              <li><FooterLink href="/careers">Careers</FooterLink></li>
              <li><FooterLink href="/contact">Contact</FooterLink></li>
            </ul>
          </div>

          <div>
            <h4 className="text-gold-400 font-serif font-medium mb-6 text-lg tracking-wide">Portals</h4>
            <ul className="space-y-3">
              <li><FooterLink href="/auth/login?role=tenant">Tenant Portal</FooterLink></li>
              <li><FooterLink href="/auth/login?role=landlord">Landlord Dashboard</FooterLink></li>
              <li><FooterLink href="/auth/login?role=agent">Agent Module</FooterLink></li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-jade-900 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-jade-400/60">
          <p>© {new Date().getFullYear()} NirVision Real Estate. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-jade-200 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-jade-200 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({ href, children }: { href: string, children: React.ReactNode }) {
  return (
    <Link href={href} className="text-jade-200 hover:text-white transition-colors text-sm flex items-center gap-2 group">
      <span className="w-0 h-px bg-gold-400 transition-all duration-300 group-hover:w-3" />
      {children}
    </Link>
  );
}
