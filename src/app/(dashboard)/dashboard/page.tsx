import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { FadeInUp, StaggerContainer, StaggerItem, HoverLift } from '@/components/shared/animations/MotionPatterns';
import { Building2, Users, Receipt, ArrowUpRight, ArrowDownRight, MoreVertical } from 'lucide-react';
import Link from 'next/link';

const kpis = [
  { title: 'Total Properties', value: '12', icon: Building2, trend: '+2', trendUp: true },
  { title: 'Active Tenants', value: '38', icon: Users, trend: '+4', trendUp: true },
  { title: 'Monthly Revenue', value: '৳ 28.5L', icon: Receipt, trend: '-5%', trendUp: false },
];

export default function DashboardHomePage() {
  return (
    <div className="space-y-8 max-w-7xl">
      
      <div className="flex justify-between items-end">
        <FadeInUp>
          <h1 className="text-3xl font-serif text-jade-950 mb-2">Portfolio Overview</h1>
          <p className="text-stone-600">Here's what's happening with your properties today.</p>
        </FadeInUp>
        <FadeInUp delay={0.1}>
          <Button variant="primary" asChild>
            <Link href="/dashboard/properties/new">Add Property</Link>
          </Button>
        </FadeInUp>
      </div>

      {/* KPI Cards */}
      <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {kpis.map((kpi, i) => {
          const Icon = kpi.icon;
          return (
            <StaggerItem key={i}>
              <HoverLift>
                <Card className="card-kpi group">
                  <div className="flex justify-between items-start mb-2">
                    <div className="size-10 rounded-xl bg-jade-50 text-jade-600 flex items-center justify-center group-hover:bg-jade-600 group-hover:text-white transition-colors">
                      <Icon className="size-5" />
                    </div>
                    <div className={`flex items-center text-sm font-medium ${kpi.trendUp ? 'text-success-600' : 'text-error-600'}`}>
                      {kpi.trendUp ? <ArrowUpRight className="size-4 mr-1" /> : <ArrowDownRight className="size-4 mr-1" />}
                      {kpi.trend}
                    </div>
                  </div>
                  <div className="text-3xl font-semibold text-stone-900 mt-2 font-mono tracking-tight">{kpi.value}</div>
                  <div className="text-sm font-medium text-stone-500 uppercase tracking-wider">{kpi.title}</div>
                </Card>
              </HoverLift>
            </StaggerItem>
          );
        })}
      </StaggerContainer>

      {/* Recent Activity & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Outstanding Rent Collection */}
        <div className="lg:col-span-2 space-y-6">
          <FadeInUp delay={0.3} className="flex justify-between items-end">
            <h2 className="text-xl font-serif text-jade-950">Pending Collections (Mashik Chada)</h2>
            <Link href="/dashboard/billing" className="text-sm font-medium text-jade-600 hover:text-jade-700">View All</Link>
          </FadeInUp>
          
          <StaggerContainer className="bg-white rounded-xl border border-stone-200 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-stone-500 bg-stone-50 uppercase border-b border-stone-200">
                  <tr>
                    <th className="px-6 py-4 font-medium">Tenant</th>
                    <th className="px-6 py-4 font-medium">Property</th>
                    <th className="px-6 py-4 font-medium text-right">Amount</th>
                    <th className="px-6 py-4 font-medium text-center">Status</th>
                    <th className="px-6 py-4"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  <tr className="hover:bg-stone-50/50 transition-colors">
                    <td className="px-6 py-4 font-medium text-stone-900">Ahmed Hasan</td>
                    <td className="px-6 py-4 text-stone-600">Serene Height, 4B</td>
                    <td className="px-6 py-4 text-right taka font-mono text-stone-900">1,20,000</td>
                    <td className="px-6 py-4 text-center"><Badge variant="warning">Due in 3 days</Badge></td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-stone-400 hover:text-jade-600"><MoreVertical className="size-4" /></button>
                    </td>
                  </tr>
                  <tr className="hover:bg-stone-50/50 transition-colors">
                    <td className="px-6 py-4 font-medium text-stone-900">Rubel Mia</td>
                    <td className="px-6 py-4 text-stone-600">Lakeside Azure, Penthouse</td>
                    <td className="px-6 py-4 text-right taka font-mono text-stone-900">1,80,000</td>
                    <td className="px-6 py-4 text-center"><Badge variant="error">Overdue</Badge></td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-stone-400 hover:text-jade-600"><MoreVertical className="size-4" /></button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </StaggerContainer>
        </div>

        {/* Maintenance Requests */}
        <div className="space-y-6">
          <FadeInUp delay={0.4} className="flex justify-between items-end">
            <h2 className="text-xl font-serif text-jade-950">Maintenance</h2>
          </FadeInUp>
          
          <StaggerContainer className="space-y-4">
            <Card>
              <CardContent className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <Badge variant="warning">High Priority</Badge>
                  <span className="text-xs text-stone-400">2h ago</span>
                </div>
                <h4 className="font-medium text-stone-900 mb-1">Water leak in Master Bath</h4>
                <p className="text-sm text-stone-500 mb-4">Serene Height, 4B</p>
                <div className="flex gap-2">
                  <Button variant="secondary" size="sm" className="w-full">Assign</Button>
                  <Button variant="outline" size="sm" className="w-full">View</Button>
                </div>
              </CardContent>
            </Card>
          </StaggerContainer>
        </div>

      </div>
    </div>
  );
}
