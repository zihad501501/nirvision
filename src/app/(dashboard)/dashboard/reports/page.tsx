import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FadeInUp, StaggerContainer, StaggerItem } from '@/components/shared/animations/MotionPatterns';
import { BarChart3, Download, TrendingUp, TrendingDown, DollarSign } from 'lucide-react';

export default function ReportsPage() {
  return (
    <div className="space-y-8 max-w-7xl">
      
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <FadeInUp>
          <h1 className="text-3xl font-serif text-jade-950 mb-2">Financial Reports</h1>
          <p className="text-stone-600">Analyze your property income and expenses.</p>
        </FadeInUp>
        <FadeInUp delay={0.1}>
          <Button variant="outline" className="shrink-0 bg-white">
            <Download className="size-4 mr-2" /> Export CSV
          </Button>
        </FadeInUp>
      </div>

      <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StaggerItem>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="size-10 rounded-xl bg-success-50 text-success-600 flex items-center justify-center">
                  <TrendingUp className="size-5" />
                </div>
                <div className="text-sm font-medium text-stone-500 uppercase tracking-wider">Total Income YTD</div>
              </div>
              <div className="taka text-3xl font-semibold text-stone-900 mb-2">34,50,000</div>
              <div className="text-xs text-success-600 font-medium">+12% vs Last Year</div>
            </CardContent>
          </Card>
        </StaggerItem>

        <StaggerItem>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="size-10 rounded-xl bg-error-50 text-error-600 flex items-center justify-center">
                  <TrendingDown className="size-5" />
                </div>
                <div className="text-sm font-medium text-stone-500 uppercase tracking-wider">Total Expenses YTD</div>
              </div>
              <div className="taka text-3xl font-semibold text-stone-900 mb-2">4,20,000</div>
              <div className="text-xs text-stone-500 font-medium">Maintenance & Taxes</div>
            </CardContent>
          </Card>
        </StaggerItem>

        <StaggerItem>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="size-10 rounded-xl bg-jade-50 text-jade-600 flex items-center justify-center">
                  <DollarSign className="size-5" />
                </div>
                <div className="text-sm font-medium text-stone-500 uppercase tracking-wider">Net Profit YTD</div>
              </div>
              <div className="taka text-3xl font-semibold text-stone-900 mb-2">30,30,000</div>
              <div className="text-xs text-jade-600 font-medium">87.8% Margin</div>
            </CardContent>
          </Card>
        </StaggerItem>
      </StaggerContainer>

      <FadeInUp delay={0.3}>
        <Card className="h-96 flex items-center justify-center bg-stone-50/50 border-dashed">
          <div className="text-center text-stone-400">
            <BarChart3 className="size-12 mx-auto mb-4 opacity-50" />
            <p className="font-medium">Chart visualization will be rendered here.</p>
            <p className="text-sm">Install Recharts or Chart.js for data visualization.</p>
          </div>
        </Card>
      </FadeInUp>

    </div>
  );
}
