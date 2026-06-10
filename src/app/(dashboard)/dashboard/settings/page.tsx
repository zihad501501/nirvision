import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { FadeInUp, StaggerContainer, StaggerItem, GoldenHorizonRule } from '@/components/shared/animations/MotionPatterns';
import { User, Bell, Shield, Key } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div className="space-y-8 max-w-5xl">
      
      <FadeInUp>
        <h1 className="text-3xl font-serif text-jade-950 mb-2">Settings & Profile</h1>
        <p className="text-stone-600">Manage your account details and preferences.</p>
      </FadeInUp>

      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Settings Navigation */}
        <FadeInUp delay={0.1} className="w-full lg:w-64 shrink-0">
          <div className="bg-white rounded-xl border border-stone-200 p-2 flex flex-row lg:flex-col gap-1 overflow-x-auto">
            <button className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium bg-jade-50 text-jade-700 whitespace-nowrap">
              <User className="size-4" /> Personal Info
            </button>
            <button className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-stone-600 hover:bg-stone-50 whitespace-nowrap">
              <Shield className="size-4" /> Verification (NID)
            </button>
            <button className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-stone-600 hover:bg-stone-50 whitespace-nowrap">
              <Bell className="size-4" /> Notifications
            </button>
            <button className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-stone-600 hover:bg-stone-50 whitespace-nowrap">
              <Key className="size-4" /> Security
            </button>
          </div>
        </FadeInUp>

        {/* Content Area */}
        <StaggerContainer className="flex-1 space-y-6">
          
          <StaggerItem>
            <Card>
              <CardContent className="p-8">
                <h3 className="text-xl font-serif text-jade-950 mb-6">Personal Information</h3>
                
                <div className="flex items-center gap-6 mb-8">
                  <div className="size-20 rounded-full bg-jade-100 flex items-center justify-center text-jade-600 border border-jade-200 shrink-0 text-2xl font-serif">
                    R
                  </div>
                  <div>
                    <Button variant="outline" size="sm" className="mb-2">Change Avatar</Button>
                    <p className="text-sm text-stone-500">JPG, GIF or PNG. Max size of 800K</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="input-label">First Name</label>
                    <Input defaultValue="Rahim" className="input-base" />
                  </div>
                  <div className="space-y-2">
                    <label className="input-label">Last Name</label>
                    <Input defaultValue="Uddin" className="input-base" />
                  </div>
                  <div className="space-y-2">
                    <label className="input-label">Email Address</label>
                    <Input defaultValue="rahim@example.com" type="email" className="input-base" />
                  </div>
                  <div className="space-y-2">
                    <label className="input-label">Phone Number</label>
                    <Input defaultValue="+880 171 234 5678" type="tel" className="input-base" />
                  </div>
                </div>

                <div className="mt-8 flex justify-end">
                  <Button variant="primary">Save Changes</Button>
                </div>
              </CardContent>
            </Card>
          </StaggerItem>

          <StaggerItem>
            <Card>
              <CardContent className="p-8 bg-stone-50/50">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-xl font-serif text-jade-950 mb-1">Identity Verification</h3>
                    <p className="text-sm text-stone-500">Required for leasing and property management.</p>
                  </div>
                  <Badge variant="verified" className="bg-success-50 text-success-700 border-success-200">Verified</Badge>
                </div>

                <div className="bg-white rounded-xl border border-stone-200 p-4 flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium text-stone-900">National ID (NID)</div>
                    <div className="text-sm text-stone-500 font-mono mt-1">1982 3456 7890 1234</div>
                  </div>
                  <Button variant="outline" size="sm">Update NID</Button>
                </div>
              </CardContent>
            </Card>
          </StaggerItem>

        </StaggerContainer>

      </div>
    </div>
  );
}
