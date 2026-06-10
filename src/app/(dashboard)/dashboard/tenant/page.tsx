import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { FadeInUp, StaggerContainer, StaggerItem } from '@/components/shared/animations/MotionPatterns';
import { Wallet, AlertCircle, FileText, Wrench, Download } from 'lucide-react';

export default function TenantDashboardPage() {
  return (
    <div className="space-y-8 max-w-5xl">
      
      <FadeInUp>
        <h1 className="text-3xl font-serif text-jade-950 mb-2">Welcome back, Rahim</h1>
        <p className="text-stone-600">Here's the latest on your apartment at Serene Height.</p>
      </FadeInUp>

      {/* Due Payment Alert */}
      <FadeInUp delay={0.1}>
        <div className="bg-warning-50 border border-warning-200 rounded-xl p-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="size-10 rounded-full bg-warning-100 flex items-center justify-center text-warning-600 shrink-0">
              <AlertCircle className="size-5" />
            </div>
            <div>
              <h3 className="font-semibold text-warning-900">Mashik Chada Due</h3>
              <p className="text-sm text-warning-700">Your rent for June 2026 is due in 3 days.</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <div className="text-xs text-warning-700 uppercase tracking-wider font-medium mb-1">Amount</div>
              <div className="taka text-warning-900 font-bold text-xl">1,20,000</div>
            </div>
            <Button variant="primary" className="whitespace-nowrap shrink-0">Pay Now</Button>
          </div>
        </div>
      </FadeInUp>

      <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Current Lease */}
        <StaggerItem className="md:col-span-2">
          <Card>
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-lg font-serif text-jade-950">Current Lease</h3>
                  <p className="text-sm text-stone-500">Serene Height • Apt 4B</p>
                </div>
                <Badge variant="occupied">Active</Badge>
              </div>
              
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-y border-stone-100">
                <div>
                  <div className="text-xs text-stone-500 mb-1">Start Date</div>
                  <div className="text-sm font-medium text-stone-900">Jan 1, 2026</div>
                </div>
                <div>
                  <div className="text-xs text-stone-500 mb-1">End Date</div>
                  <div className="text-sm font-medium text-stone-900">Dec 31, 2026</div>
                </div>
                <div>
                  <div className="text-xs text-stone-500 mb-1">Security Deposit</div>
                  <div className="taka text-sm font-medium text-stone-900">2,40,000</div>
                </div>
                <div>
                  <div className="text-xs text-stone-500 mb-1">Monthly Rent</div>
                  <div className="taka text-sm font-medium text-stone-900">1,20,000</div>
                </div>
              </div>

              <div className="mt-4 flex justify-end">
                <Button variant="ghost" size="sm" className="text-jade-600">
                  <FileText className="size-4 mr-2" /> View Contract
                </Button>
              </div>
            </CardContent>
          </Card>
        </StaggerItem>

        {/* Quick Actions */}
        <StaggerItem className="md:col-span-1">
          <Card className="h-full">
            <CardContent className="p-6">
              <h3 className="text-lg font-serif text-jade-950 mb-6">Quick Actions</h3>
              <div className="space-y-3">
                <Button variant="secondary" className="w-full justify-start h-12">
                  <Wrench className="size-4 mr-3 text-stone-400" />
                  Request Maintenance
                </Button>
                <Button variant="secondary" className="w-full justify-start h-12">
                  <Wallet className="size-4 mr-3 text-stone-400" />
                  Payment History
                </Button>
                <Button variant="secondary" className="w-full justify-start h-12">
                  <Download className="size-4 mr-3 text-stone-400" />
                  Download NOC
                </Button>
              </div>
            </CardContent>
          </Card>
        </StaggerItem>

      </StaggerContainer>

    </div>
  );
}
