"use client";

import { useState, useEffect } from "react";
import { FileText, CalendarDays, Users, Star } from "lucide-react";
import { useRouter } from "next/navigation";

export default function AdminDashboard() {
  const [stats, setStats] = useState({ quotes: 0, bookings: 0, customers: 0 });
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const apiBase = process.env.NEXT_PUBLIC_API_URL || `http://${window.location.hostname}:5000/api`;
        
        // Fetch all data to get counts. In a real production app, you'd want dedicated count endpoints.
        const [quotesRes, bookingsRes, customersRes] = await Promise.all([
          fetch(`${apiBase}/quotes`, { credentials: "include" }),
          fetch(`${apiBase}/bookings`, { credentials: "include" }),
          fetch(`${apiBase}/customers`, { credentials: "include" })
        ]);

        if (quotesRes.status === 401 || bookingsRes.status === 401) {
          router.push("/admin/login");
          return;
        }

        const [quotes, bookings, customers] = await Promise.all([
          quotesRes.json(),
          bookingsRes.json(),
          customersRes.json()
        ]);

        setStats({
          quotes: quotes.data?.length || 0,
          bookings: bookings.data?.length || 0,
          customers: customers.data?.length || 0,
        });
      } catch (err) {
        console.error("Error fetching stats:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [router]);

  const cards = [
    { title: "Total Quotes", value: stats.quotes, icon: FileText, color: "text-blue-600", bg: "bg-blue-100" },
    { title: "Total Bookings", value: stats.bookings, icon: CalendarDays, color: "text-green-600", bg: "bg-green-100" },
    { title: "Customers", value: stats.customers, icon: Users, color: "text-purple-600", bg: "bg-purple-100" },
    { title: "Reviews", value: 0, icon: Star, color: "text-yellow-600", bg: "bg-yellow-100" },
  ];

  return (
    <div>
      <h1 className="text-3xl font-poppins font-bold text-primary-navy mb-8">Dashboard Overview</h1>
      
      {loading ? (
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent-teal"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, i) => {
            const Icon = card.icon;
            return (
              <div key={i} className="bg-white rounded-xl shadow-sm p-6 flex items-center space-x-4 border border-gray-100">
                <div className={`p-4 rounded-full ${card.bg}`}>
                  <Icon className={`w-8 h-8 ${card.color}`} />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500">{card.title}</p>
                  <p className="text-3xl font-bold text-gray-900">{card.value}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
