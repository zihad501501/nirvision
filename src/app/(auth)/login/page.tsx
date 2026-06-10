import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { FadeInUp, GoldenHorizonRule } from '@/components/shared/animations/MotionPatterns';
import Link from 'next/link';

export default function LoginPage() {
  return (
    <FadeInUp>
      <div className="mb-8">
        <h1 className="text-3xl font-serif text-jade-950 mb-3">Welcome back</h1>
        <GoldenHorizonRule className="w-12 mb-4" />
        <p className="text-stone-500">Sign in to your NirVision account to manage your properties and payments.</p>
      </div>

      <form className="space-y-5">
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
          <div className="flex justify-between items-center">
            <label className="input-label mb-0" htmlFor="password">Password</label>
            <Link href="/auth/forgot" className="text-sm font-medium text-jade-600 hover:text-jade-700">
              Forgot password?
            </Link>
          </div>
          <Input 
            id="password" 
            type="password" 
            placeholder="••••••••" 
            className="input-base"
          />
        </div>

        <Button variant="primary" className="w-full h-12 text-base mt-2">
          Sign In
        </Button>
      </form>

      <div className="mt-8 text-center text-sm text-stone-600">
        Don&apos;t have an account?{' '}
        <Link href="/auth/register" className="font-semibold text-jade-600 hover:text-jade-700">
          Request Access
        </Link>
      </div>
    </FadeInUp>
  );
}
