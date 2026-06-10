import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { FadeInUp, StaggerContainer, StaggerItem, HoverLift } from '@/components/shared/animations/MotionPatterns';
import { Download, FileText, Send, Filter, CheckCircle2, Clock } from 'lucide-react';

const invoices = [
  { id: 'INV-2026-06-001', tenant: 'Ahmed Hasan', property: 'Serene Height, 4B', amount: '1,20,000', status: 'Pending', dueDate: 'Jun 15, 2026' },
  { id: 'INV-2026-06-002', tenant: 'Rubel Mia', property: 'Lakeside Azure, Penthouse', amount: '1,80,000', status: 'Overdue', dueDate: 'Jun 05, 2026' },
  { id: 'INV-2026-06-003', tenant: 'Nusrat Jahan', property: 'Lakeview Penthouse', amount: '1,50,000', status: 'Paid', dueDate: 'Jun 01, 2026' },
  { id: 'INV-2026-05-001', tenant: 'Ahmed Hasan', property: 'Serene Height, 4B', amount: '1,20,000', status: 'Paid', dueDate: 'May 15, 2026' },
];

export default function DashboardBillingPage() {
  return (
    <div className="space-y-8 max-w-7xl">
      
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <FadeInUp>
          <h1 className="text-3xl font-serif text-jade-950 mb-2">Mashik Chada & Billing</h1>
          <p className="text-stone-600">Track rent collections, generate invoices, and send reminders.</p>
        </FadeInUp>
        <FadeInUp delay={0.1}>
          <Button variant="primary" className="shrink-0">
            <FileText className="size-4 mr-2" /> Generate Invoices
          </Button>
        </FadeInUp>
      </div>

      <StaggerContainer className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StaggerItem className="md:col-span-1">
          <Card className="bg-jade-950 text-white border-0">
            <CardContent className="p-6">
              <div className="text-sm font-medium text-jade-300 uppercase tracking-wider mb-2">Total Collected (June)</div>
              <div className="taka text-3xl font-semibold mb-4">1,50,000</div>
              <div className="w-full bg-jade-900 rounded-full h-2 mb-2">
                <div className="bg-gold-400 h-2 rounded-full" style={{ width: '33%' }} />
              </div>
              <div className="text-xs text-jade-300 text-right">33% Collected</div>
            </CardContent>
          </Card>
        </StaggerItem>

        <StaggerItem className="md:col-span-1">
          <Card>
            <CardContent className="p-6">
              <div className="text-sm font-medium text-stone-500 uppercase tracking-wider mb-2">Pending Dues</div>
              <div className="taka text-3xl font-semibold text-stone-900 mb-1">1,20,000</div>
              <div className="text-xs font-medium text-warning-600 flex items-center mt-2">
                <Clock className="size-3 mr-1" /> Due in 3 days
              </div>
            </CardContent>
          </Card>
        </StaggerItem>

        <StaggerItem className="md:col-span-1">
          <Card>
            <CardContent className="p-6">
              <div className="text-sm font-medium text-stone-500 uppercase tracking-wider mb-2">Overdue Amount</div>
              <div className="taka text-3xl font-semibold text-error-600 mb-1">1,80,000</div>
              <div className="text-xs font-medium text-error-600 mt-2">1 Tenant Overdue</div>
            </CardContent>
          </Card>
        </StaggerItem>
      </StaggerContainer>

      <FadeInUp delay={0.3}>
        <div className="bg-white rounded-xl border border-stone-200 overflow-hidden shadow-sm">
          <div className="p-4 border-b border-stone-200 flex justify-between items-center bg-stone-50/50">
            <h3 className="font-semibold text-stone-900">Recent Invoices</h3>
            <Button variant="outline" size="sm" className="h-9 bg-white">
              <Filter className="size-4 mr-2" /> Filter
            </Button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-stone-500 bg-stone-50 uppercase border-b border-stone-200">
                <tr>
                  <th className="px-6 py-4 font-medium">Invoice ID</th>
                  <th className="px-6 py-4 font-medium">Tenant & Property</th>
                  <th className="px-6 py-4 font-medium">Due Date</th>
                  <th className="px-6 py-4 font-medium text-center">Status</th>
                  <th className="px-6 py-4 font-medium text-right">Amount</th>
                  <th className="px-6 py-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {invoices.map((inv) => (
                  <tr key={inv.id} className="hover:bg-stone-50/50 transition-colors">
                    <td className="px-6 py-4 font-mono text-stone-600">{inv.id}</td>
                    <td className="px-6 py-4">
                      <div className="font-medium text-stone-900">{inv.tenant}</div>
                      <div className="text-xs text-stone-500 mt-0.5">{inv.property}</div>
                    </td>
                    <td className="px-6 py-4 text-stone-600">{inv.dueDate}</td>
                    <td className="px-6 py-4 text-center">
                      <Badge variant={
                        inv.status === 'Paid' ? 'occupied' : 
                        inv.status === 'Overdue' ? 'error' : 'warning'
                      }>
                        {inv.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-right taka font-mono font-medium text-stone-900">
                      {inv.amount}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center gap-2">
                        {inv.status !== 'Paid' && (
                          <button className="p-1.5 text-stone-400 hover:text-jade-600 rounded bg-white border border-stone-200 shadow-sm hover:shadow" title="Send Reminder">
                            <Send className="size-3.5" />
                          </button>
                        )}
                        <button className="p-1.5 text-stone-400 hover:text-jade-600 rounded bg-white border border-stone-200 shadow-sm hover:shadow" title="Download PDF">
                          <Download className="size-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </FadeInUp>

    </div>
  );
}
