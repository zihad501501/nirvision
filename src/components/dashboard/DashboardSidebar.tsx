'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Home, Building2, Users, Receipt, FileText, Settings, LogOut } from 'lucide-react'; // Need to install lucide-react if not already installed by shadcn

const navItems = [
  { name: 'Dashboard', href: '/dashboard', icon: Home },
  { name: 'Properties', href: '/dashboard/properties', icon: Building2 },
  { name: 'Tenants', href: '/dashboard/tenants', icon: Users },
  { name: 'Mashik Chada', href: '/dashboard/billing', icon: Receipt },
  { name: 'Reports', href: '/dashboard/reports', icon: FileText },
  { name: 'Settings', href: '/dashboard/settings', icon: Settings },
];

export function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-jade-950 text-jade-50 h-screen fixed top-0 left-0 flex flex-col border-r border-jade-900 z-40">
      
      {/* Brand */}
      <div className="h-16 flex items-center px-6 border-b border-jade-900/50">
        <Link href="/" className="flex items-center gap-2">
          <div className="size-6 bg-gold-500 rounded flex items-center justify-center">
            <span className="font-serif text-jade-950 text-sm leading-none">N</span>
          </div>
          <span className="font-serif text-lg font-medium tracking-tight text-white">
            NirVision
          </span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-6 px-4 space-y-1 overflow-y-auto">
        <div className="text-xs font-medium text-jade-400/60 uppercase tracking-wider mb-4 px-2">Main Menu</div>
        {navItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
          const Icon = item.icon;
          
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 group relative",
                isActive 
                  ? "bg-jade-900 text-white" 
                  : "text-jade-200 hover:bg-jade-900/50 hover:text-white"
              )}
            >
              <Icon className={cn("size-5", isActive ? "text-gold-400" : "text-jade-400 group-hover:text-gold-400/70")} />
              {item.name}
              {isActive && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-gold-400 rounded-r-full" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer / User Area */}
      <div className="p-4 border-t border-jade-900/50">
        <button className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-jade-200 hover:bg-jade-900/50 hover:text-white w-full transition-all duration-200">
          <LogOut className="size-5 text-jade-400" />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
