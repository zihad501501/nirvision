import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { FadeInUp, StaggerContainer, StaggerItem } from '@/components/shared/animations/MotionPatterns';
import { Plus, Filter, MessageSquare, Wrench } from 'lucide-react';

const tickets = [
  { id: 'TCK-001', title: 'Water leak in Master Bath', property: 'Serene Height, 4B', priority: 'High', status: 'Open', date: '2h ago' },
  { id: 'TCK-002', title: 'AC not cooling', property: 'Lakeside Azure, Penthouse', priority: 'Medium', status: 'In Progress', date: '1d ago' },
  { id: 'TCK-003', title: 'Broken door handle', property: 'Serene Height, 2A', priority: 'Low', status: 'Resolved', date: '3d ago' },
];

export default function MaintenancePage() {
  return (
    <div className="space-y-8 max-w-7xl">
      
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <FadeInUp>
          <h1 className="text-3xl font-serif text-jade-950 mb-2">Maintenance Requests</h1>
          <p className="text-stone-600">Track and manage property repair tickets.</p>
        </FadeInUp>
        <FadeInUp delay={0.1}>
          <Button variant="primary" className="shrink-0">
            <Plus className="size-4 mr-2" /> New Ticket
          </Button>
        </FadeInUp>
      </div>

      <FadeInUp delay={0.2} className="flex gap-4">
        <Button variant="outline" className="h-11 px-4 bg-white">
          <Filter className="size-4 mr-2" /> Filter Status
        </Button>
      </FadeInUp>

      <StaggerContainer className="bg-white rounded-xl border border-stone-200 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-stone-500 bg-stone-50 uppercase border-b border-stone-200">
              <tr>
                <th className="px-6 py-4 font-medium">Ticket ID</th>
                <th className="px-6 py-4 font-medium">Issue</th>
                <th className="px-6 py-4 font-medium">Priority</th>
                <th className="px-6 py-4 font-medium text-center">Status</th>
                <th className="px-6 py-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {tickets.map((ticket) => (
                <StaggerItem asChild key={ticket.id}>
                  <tr className="hover:bg-stone-50/50 transition-colors">
                    <td className="px-6 py-4 font-mono text-stone-600">{ticket.id}</td>
                    <td className="px-6 py-4">
                      <div className="font-medium text-stone-900">{ticket.title}</div>
                      <div className="text-xs text-stone-500 mt-0.5">{ticket.property} • Reported {ticket.date}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                        ticket.priority === 'High' ? 'bg-error-50 text-error-700' :
                        ticket.priority === 'Medium' ? 'bg-warning-50 text-warning-700' :
                        'bg-stone-100 text-stone-700'
                      }`}>
                        {ticket.priority}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <Badge variant={
                        ticket.status === 'Resolved' ? 'occupied' : 
                        ticket.status === 'Open' ? 'error' : 'warning'
                      }>
                        {ticket.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <button className="p-1.5 text-stone-400 hover:text-jade-600 rounded bg-white border border-stone-200 shadow-sm hover:shadow" title="View Details">
                          <Wrench className="size-3.5" />
                        </button>
                        <button className="p-1.5 text-stone-400 hover:text-jade-600 rounded bg-white border border-stone-200 shadow-sm hover:shadow" title="Message Tenant">
                          <MessageSquare className="size-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                </StaggerItem>
              ))}
            </tbody>
          </table>
        </div>
      </StaggerContainer>

    </div>
  );
}
