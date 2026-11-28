"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  CalendarDays,
  Users,
  LogOut,
  Briefcase,
  Star,
  Mail,
  Search
} from "lucide-react";

export default function AdminDashboardLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();

  const navigation = [
    { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
    { name: "Quotes", href: "/admin/quotes", icon: FileText },
    { name: "Bookings", href: "/admin/bookings", icon: CalendarDays },
    { name: "Customers", href: "/admin/customers", icon: Users },
    { name: "Services", href: "/admin/services", icon: Briefcase },
    { name: "Reviews", href: "/admin/reviews", icon: Star },
    { name: "Contacts", href: "/admin/contacts", icon: Mail },
  ];

  const handleLogout = async () => {
    try {
      const apiBase = process.env.NEXT_PUBLIC_API_URL || `http://${window.location.hostname}:5000/api`;
      await fetch(`${apiBase}/auth/logout`, { method: "POST", credentials: "include" });
      router.push("/admin/login");
    } catch (err) {
      console.error(err);
      router.push("/admin/login");
    }
  };

  return (
    <div className="flex h-screen bg-gray-50/50">
      {/* Sidebar */}
      <div className="w-[260px] bg-[#1a1f37] text-white flex flex-col justify-between">
        <div>
          {/* Logo Section */}
          <div className="h-24 flex items-center px-6 border-b border-white/5">
            <div className="bg-white px-4 py-2.5 rounded-xl w-full flex items-center justify-center shadow-sm">
              <img src="/logo002.webp" alt="Clearora" className="h-10 object-contain" />
            </div>
          </div>
          
          {/* Navigation */}
          <nav className="px-4 py-6 space-y-1">
            {navigation.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                    isActive
                      ? "bg-blue-600 text-white shadow-md shadow-blue-900/20"
                      : "text-gray-400 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <Icon className={`w-5 h-5 ${isActive ? "text-white" : "text-gray-400"}`} />
                  <span className="font-medium text-sm">{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* User Profile (Sidebar Bottom) */}
        <div className="p-4 border-t border-white/5">
          <div className="flex items-center space-x-3 px-2 py-2">
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-sm font-bold border border-white/20">
              A
            </div>
            <div className="flex-1">
              <div className="text-sm font-semibold text-white">Admin</div>
              <div className="text-xs text-gray-400">Clearora</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-8 z-10 sticky top-0">
          
          {/* Search Bar */}
          <div className="flex-1 max-w-xl">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search quotes, bookings, customers..."
                className="block w-full pl-10 pr-3 py-2.5 border border-gray-200 rounded-xl leading-5 bg-gray-50/50 placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-colors"
              />
            </div>
          </div>

          {/* Right Header Actions */}
          <div className="flex items-center space-x-6 ml-4">  
            {/* Logout */}
            <button 
              onClick={handleLogout}
              className="flex items-center space-x-2 text-gray-600 hover:text-red-600 transition-colors pl-4 border-l border-gray-200"
            >
              <LogOut className="h-5 w-5" />
              <span className="font-medium text-sm hidden sm:block">Logout</span>
            </button>
          </div>
        </header>
        
        {/* Scrollable Content */}
        <main className="flex-1 overflow-y-auto p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
