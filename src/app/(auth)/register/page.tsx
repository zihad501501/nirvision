import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { FadeInUp, GoldenHorizonRule } from '@/components/shared/animations/MotionPatterns';
import Link from 'next/link';

export default function RegisterPage() {
  return (
    <FadeInUp>
      <div className="mb-8">
        <h1 className="text-3xl font-serif text-jade-950 mb-3">Request Access</h1>
        <GoldenHorizonRule className="w-12 mb-4" />
        <p className="text-stone-500">Apply for a NirVision account. Our team will verify your details before granting access.</p>
      </div>

      <form className="space-y-5">
        
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="input-label" htmlFor="firstName">First Name</label>
            <Input id="firstName" placeholder="Rahim" className="input-base" />
          </div>
          <div className="space-y-2">
            <label className="input-label" htmlFor="lastName">Last Name</label>
            <Input id="lastName" placeholder="Uddin" className="input-base" />
          </div>
        </div>

        <div className="space-y-2">
          <label className="input-label" htmlFor="phone">Phone Number</label>
          <Input 
            id="phone" 
            type="tel" 
            placeholder="e.g. 01700000000" 
            className="input-base"
          />
        </div>

        <div className="space-y-2">
          <label className="input-label" htmlFor="nid">NID Number (Optional)</label>
          <Input 
            id="nid" 
            type="text" 
            placeholder="For faster verification" 
            className="input-base"
          />
        </div>

        <Button variant="primary" className="w-full h-12 text-base mt-4">
          Submit Request
        </Button>
      </form>

      <div className="mt-8 text-center text-sm text-stone-600">
        Already have an account?{' '}
        <Link href="/auth/login" className="font-semibold text-jade-600 hover:text-jade-700">
          Sign In
        </Link>
      </div>
    </FadeInUp>
  );
}
