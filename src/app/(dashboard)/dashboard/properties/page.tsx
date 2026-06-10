import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { FadeInUp, StaggerContainer, StaggerItem } from '@/components/shared/animations/MotionPatterns';
import { Search, Plus, Filter, MoreVertical, MapPin } from 'lucide-react';
import Link from 'next/link';

const properties = [
  { id: 1, name: 'Lakeside Azure Duplex', units: 1, location: 'Gulshan-2', status: 'Occupied', rent: '1,80,000' },
  { id: 2, name: 'Serene Height', units: 8, location: 'Banani', status: 'Mixed', rent: '9,60,000' },
  { id: 3, name: 'Lakeview Penthouse', units: 1, location: 'Dhanmondi', status: 'Vacant', rent: '1,50,000' },
  { id: 4, name: 'Baridhara Embassy Suite', units: 2, location: 'Baridhara', status: 'Occupied', rent: '5,00,000' },
];

export default function DashboardPropertiesPage() {
  return (
    <div className="space-y-8 max-w-7xl">
      
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <FadeInUp>
          <h1 className="text-3xl font-serif text-jade-950 mb-2">Properties</h1>
          <p className="text-stone-600">Manage your property portfolio and listings.</p>
        </FadeInUp>
        <FadeInUp delay={0.1}>
          <Button variant="primary" className="shrink-0">
            <Plus className="size-4 mr-2" /> Add Property
          </Button>
        </FadeInUp>
      </div>

      <FadeInUp delay={0.2} className="flex gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-stone-400" />
          <Input placeholder="Search by name or location..." className="pl-10 h-11 bg-white border-stone-200" />
        </div>
        <Button variant="outline" className="h-11 px-4 bg-white">
          <Filter className="size-4 mr-2" /> Filters
        </Button>
      </FadeInUp>

      <FadeInUp delay={0.3}>
        <div className="bg-white rounded-xl border border-stone-200 overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-stone-500 bg-stone-50 uppercase border-b border-stone-200">
                <tr>
                  <th className="px-6 py-4 font-medium">Property Name</th>
                  <th className="px-6 py-4 font-medium">Location</th>
                  <th className="px-6 py-4 font-medium text-center">Units</th>
                  <th className="px-6 py-4 font-medium text-center">Status</th>
                  <th className="px-6 py-4 font-medium text-right">Total Value (Monthly)</th>
                  <th className="px-6 py-4"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {properties.map((property) => (
                  <tr key={property.id} className="hover:bg-stone-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-medium text-stone-900">{property.name}</div>
                      <div className="text-xs text-stone-500 mt-0.5">ID: NV-PROP-{property.id}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center text-stone-600">
                        <MapPin className="size-3.5 mr-1.5 text-stone-400" />
                        {property.location}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center text-stone-600 font-medium">{property.units}</td>
                    <td className="px-6 py-4 text-center">
                      <Badge variant={
                        property.status === 'Occupied' ? 'occupied' : 
                        property.status === 'Vacant' ? 'vacant' : 'gold'
                      }>
                        {property.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-right taka font-mono font-medium text-stone-900">
                      {property.rent}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="p-2 text-stone-400 hover:text-jade-600 rounded-md hover:bg-stone-100 transition-colors">
                        <MoreVertical className="size-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="border-t border-stone-200 bg-stone-50 p-4 flex items-center justify-between text-sm text-stone-600">
            <div>Showing 1 to 4 of 4 entries</div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" disabled>Previous</Button>
              <Button variant="outline" size="sm" disabled>Next</Button>
            </div>
          </div>
        </div>
      </FadeInUp>

    </div>
  );
}
