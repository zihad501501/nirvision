import { Bell, Search, User } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { ThemeToggle } from '@/components/theme-toggle';

export function DashboardTopbar() {
  return (
    <header className="h-16 bg-white dark:bg-stone-900 border-b border-stone-200 dark:border-stone-800 flex items-center justify-between px-8 sticky top-0 z-30 transition-colors">
      
      {/* Search */}
      <div className="w-96 relative hidden md:block">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-stone-400" />
        <Input 
          placeholder="Search properties, tenants, or transactions..." 
          className="pl-10 bg-stone-50 dark:bg-stone-950 border-stone-200 dark:border-stone-800 focus:bg-white dark:focus:bg-stone-900 h-10 transition-colors"
        />
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-6 ml-auto md:ml-0">
        
        {/* Theme Toggle */}
        <ThemeToggle />

        {/* Notifications */}
        <button className="relative p-2 text-stone-500 hover:text-jade-600 transition-colors rounded-full hover:bg-jade-50 dark:hover:bg-stone-800">
          <Bell className="size-5" />
          <span className="absolute top-1.5 right-1.5 size-2 bg-error-500 rounded-full border border-white dark:border-stone-900" />
        </button>

        {/* User Profile */}
        <div className="flex items-center gap-3 pl-6 border-l border-stone-200">
          <div className="text-right hidden sm:block">
            <div className="text-sm font-semibold text-stone-900">Rahim Uddin</div>
            <div className="text-xs text-stone-500">Property Manager</div>
          </div>
          <div className="size-9 rounded-full bg-jade-100 border border-jade-200 flex items-center justify-center text-jade-700">
            <User className="size-5" />
          </div>
        </div>
      </div>
    </header>
  );
}
