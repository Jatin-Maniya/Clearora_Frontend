"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  FileText, CalendarDays, Users, Star,
  TrendingUp, TrendingDown, Minus,
  Calendar, ChevronDown, ChevronRight
} from "lucide-react";
import { useRouter } from "next/navigation";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart
} from "recharts";

const TREND_RANGES = [
  { value: "7d", label: "Last 7 days" },
  { value: "30d", label: "Last 30 days" },
  { value: "90d", label: "Last 3 months" },
  { value: "12m", label: "Last 12 months" },
];

function getTrendWindow(rangeKey) {
  const end = new Date();
  end.setHours(23, 59, 59, 999);
  const start = new Date();

  if (rangeKey === "30d") {
    start.setDate(end.getDate() - 29);
  } else if (rangeKey === "90d") {
    start.setDate(end.getDate() - 90);
  } else if (rangeKey === "12m") {
    start.setMonth(end.getMonth() - 11, 1);
  } else {
    start.setDate(end.getDate() - 6);
  }
  start.setHours(0, 0, 0, 0);
  return { start, end };
}

function buildBookingsTrendSeries(bookings, rangeKey) {
  const { start, end } = getTrendWindow(rangeKey);
  const timestamps = (Array.isArray(bookings) ? bookings : [])
    .map((b) => new Date(b.created_at).getTime())
    .filter((t) => !Number.isNaN(t));

  if (rangeKey === "12m") {
    const series = [];
    for (let i = 11; i >= 0; i--) {
      const monthStart = new Date(end.getFullYear(), end.getMonth() - i, 1, 0, 0, 0, 0);
      const monthEnd = new Date(end.getFullYear(), end.getMonth() - i + 1, 0, 23, 59, 59, 999);
      const count = timestamps.filter((t) => t >= monthStart.getTime() && t <= monthEnd.getTime()).length;
      series.push({
        name: monthStart.toLocaleDateString("en-US", { month: "short", year: "2-digit" }),
        bookings: count,
      });
    }
    return series;
  }

  if (rangeKey === "90d") {
    const series = [];
    const cursor = new Date(start);
    while (cursor <= end) {
      const bucketStart = new Date(cursor);
      bucketStart.setHours(0, 0, 0, 0);
      const bucketEnd = new Date(cursor);
      bucketEnd.setDate(bucketEnd.getDate() + 6);
      bucketEnd.setHours(23, 59, 59, 999);
      const cappedEnd = bucketEnd > end ? end : bucketEnd;
      const count = timestamps.filter((t) => t >= bucketStart.getTime() && t <= cappedEnd.getTime()).length;
      series.push({
        name: bucketStart.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
        bookings: count,
      });
      cursor.setDate(cursor.getDate() + 7);
    }
    return series;
  }

  const days = rangeKey === "30d" ? 30 : 7;
  const series = [];
  for (let i = days - 1; i >= 0; i--) {
    const dayStart = new Date(end);
    dayStart.setDate(end.getDate() - i);
    dayStart.setHours(0, 0, 0, 0);
    const dayEnd = new Date(dayStart);
    dayEnd.setHours(23, 59, 59, 999);
    const count = timestamps.filter((t) => t >= dayStart.getTime() && t <= dayEnd.getTime()).length;
    series.push({
      name: dayStart.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      bookings: count,
    });
  }
  return series;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState({ quotes: { value: 0 }, bookings: { value: 0 }, customers: { value: 0 }, reviews: { value: 0 } });
  const [summary, setSummary] = useState({ newQuotes: 0, upcomingBookings: 0, completedJobs: 0, unreadContacts: 0, pendingReviews: 0 });
  const [chartData, setChartData] = useState([]);
  const [trendRange, setTrendRange] = useState("7d");
  const [chartLoading, setChartLoading] = useState(false);
  const [recentQuotes, setRecentQuotes] = useState([]);
  const [recentBookings, setRecentBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const handleTrendRangeChange = async (nextRange) => {
    setTrendRange(nextRange);
    setChartLoading(true);
    try {
      const apiBase = process.env.NEXT_PUBLIC_API_URL || `http://${window.location.hostname}:5000/api`;
      const { start, end } = getTrendWindow(nextRange);
      const baseParams = new URLSearchParams({
        page: "1",
        limit: "1000",
        startDate: start.toISOString(),
        endDate: end.toISOString(),
      });
      const res = await fetch(`${apiBase}/bookings?${baseParams.toString()}`, { credentials: "include" });
      if (res.status === 401) {
        router.push("/admin/login");
        return;
      }
      const json = await res.json();
      if (json?.success && Array.isArray(json.data)) {
        let allBookings = [...json.data];
        const totalPages = json.meta?.pagination?.totalPages || 1;
        if (totalPages > 1) {
          const restResponses = await Promise.all(
            Array.from({ length: totalPages - 1 }, (_, idx) => {
              const pageParams = new URLSearchParams({
                page: String(idx + 2),
                limit: "1000",
                startDate: start.toISOString(),
                endDate: end.toISOString(),
              });
              return fetch(`${apiBase}/bookings?${pageParams.toString()}`, { credentials: "include" }).then((r) =>
                r.ok ? r.json() : null
              );
            })
          );
          restResponses.forEach((r) => {
            if (r?.success && Array.isArray(r.data)) {
              allBookings = allBookings.concat(r.data);
            }
          });
        }
        setChartData(buildBookingsTrendSeries(allBookings, nextRange));
      }
    } catch (err) {
      console.error("Error fetching bookings trend:", err);
    } finally {
      setChartLoading(false);
    }
  };

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const apiBase = process.env.NEXT_PUBLIC_API_URL || `http://${window.location.hostname}:5000/api`;

        const res = await fetch(`${apiBase}/dashboard`, { credentials: "include" });

        if (res.status === 401) {
          router.push("/admin/login");
          return;
        }

        const json = await res.json();

        if (json.success && json.data) {
          setStats(json.data.stats);
          if (json.data.summary) {
            setSummary(json.data.summary);
          }
          setChartData(json.data.chartData);

          const calculateAmount = (item) => {
            // Hourly services like move-in/move-out
            if (item.service?.slug?.includes('move') || item.service?.pricing_type === 'hourly') {
              return "£50/hr";
            }

            // Tiered pricing based on bedrooms
            const beds = item.bedrooms || 1;
            let activeBasePrice = 156;
            if (beds === 2) activeBasePrice = 176;
            else if (beds === 3) activeBasePrice = 206;
            else if (beds >= 4) activeBasePrice = 236;

            // Discount multiplier based on frequency
            let multiplier = 1;
            const freq = item.cleaning_frequency || 'One-Time';
            if (freq.includes('Biweekly')) multiplier = 0.90;
            else if (freq.includes('Weekly')) multiplier = 0.85;
            else if (freq.includes('Monthly')) multiplier = 0.95;

            return "£" + Math.round(activeBasePrice * multiplier).toLocaleString('en-GB');
          };

          // Map backend Quote structure to UI structure
          setRecentQuotes(json.data.recentQuotes.map((q) => ({
            id: q.id,
            customer: q.customer?.full_name || 'Unknown',
            date: new Date(q.created_at).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
            status: q.status,
            amount: calculateAmount(q)
          })));

          // Map backend Booking structure to UI structure
          setRecentBookings(json.data.recentBookings.map((b) => ({
            id: b.id,
            customer: b.customer?.full_name || 'Unknown',
            date: new Date(b.created_at).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
            status: b.status,
            amount: calculateAmount(b)
          })));
        }
      } catch (err) {
        console.error("Error fetching dashboard data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, [router]);

  const cards = [
    {
      title: "Total Quotes", value: stats.quotes?.value || 0, icon: FileText,
      color: "text-blue-500", bg: "bg-blue-50",
      trend: stats.quotes?.trend || "—", trendText: stats.quotes?.trendText || "", trendUp: stats.quotes?.trendUp ?? null
    },
    {
      title: "Total Bookings", value: stats.bookings?.value || 0, icon: CalendarDays,
      color: "text-green-500", bg: "bg-green-50",
      trend: stats.bookings?.trend || "—", trendText: stats.bookings?.trendText || "", trendUp: stats.bookings?.trendUp ?? null
    },
    {
      title: "Customers", value: stats.customers?.value || 0, icon: Users,
      color: "text-purple-500", bg: "bg-purple-50",
      trend: stats.customers?.trend || "—", trendText: stats.customers?.trendText || "", trendUp: stats.customers?.trendUp ?? null
    },
    {
      title: "Reviews", value: stats.reviews?.value || 0, icon: Star,
      color: "text-yellow-500", bg: "bg-yellow-50",
      trend: stats.reviews?.trend || "—", trendText: stats.reviews?.trendText || "", trendUp: stats.reviews?.trendUp ?? null
    },
  ];

  const getStatusBadge = (status) => {
    switch (status.toLowerCase()) {
      case 'confirmed':
      case 'accepted':
        return <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full">{status}</span>;
      case 'pending':
        return <span className="px-3 py-1 bg-yellow-100 text-yellow-700 text-xs font-semibold rounded-full">{status}</span>;
      case 'sent':
        return <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full">{status}</span>;
      default:
        return <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-semibold rounded-full">{status}</span>;
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">

      {/* Header Banner */}
      <div
        className="relative rounded-2xl p-8 mb-8 overflow-hidden flex flex-col sm:flex-row sm:items-center justify-between min-h-[160px] border border-gray-100 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/header.png')" }}
      >

        {/* Content */}
        <div className="relative z-10 flex-1 max-w-xl">
          <h1 className="text-3xl font-poppins font-bold text-[#1a1f37] mb-2">
            Welcome back, Admin!
          </h1>
          <p className="text-gray-500 text-sm">
            Here's what's happening with your cleaning service today.
          </p>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      ) : (
        <>
          {/* Stats Cards Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {cards.map((card, i) => {
              const Icon = card.icon;
              return (
                <div key={i} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col justify-between h-full">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className={`p-4 rounded-full ${card.bg}`}>
                      <Icon className={`w-7 h-7 ${card.color}`} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-500">{card.title}</p>
                      <p className="text-3xl font-bold text-gray-900 mt-1">{card.value}</p>
                    </div>
                  </div>
                  <div className="flex items-center text-xs mt-2">
                    {card.trendUp === true && <TrendingUp className="w-3 h-3 text-green-500 mr-1" />}
                    {card.trendUp === false && <TrendingDown className="w-3 h-3 text-red-500 mr-1" />}
                    {card.trendUp === null && <Minus className="w-3 h-3 text-gray-400 mr-1" />}

                    <span className={`font-semibold mr-1 ${card.trendUp === true ? 'text-green-600' :
                      card.trendUp === false ? 'text-red-600' : 'text-gray-500'
                      }`}>
                      {card.trend}
                    </span>
                    <span className="text-gray-400">{card.trendText}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Backend Operational Summary */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            <Link href="/admin/quotes" className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm hover:border-blue-200 transition-colors">
              <p className="text-xs font-semibold text-gray-500 uppercase">New Quotes</p>
              <p className="text-2xl font-bold text-blue-600 mt-1">{summary.newQuotes ?? 0}</p>
            </Link>
            <Link href="/admin/bookings" className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm hover:border-emerald-200 transition-colors">
              <p className="text-xs font-semibold text-gray-500 uppercase">Upcoming Bookings</p>
              <p className="text-2xl font-bold text-emerald-600 mt-1">{summary.upcomingBookings ?? 0}</p>
            </Link>
            <Link href="/admin/bookings" className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm hover:border-gray-300 transition-colors">
              <p className="text-xs font-semibold text-gray-500 uppercase">Completed Jobs</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">{summary.completedJobs ?? 0}</p>
            </Link>
            <Link href="/admin/contacts" className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm hover:border-amber-200 transition-colors">
              <p className="text-xs font-semibold text-gray-500 uppercase">Unread Contacts</p>
              <p className="text-2xl font-bold text-amber-600 mt-1">{summary.unreadContacts ?? 0}</p>
            </Link>
            <Link href="/admin/reviews" className="bg-white rounded-xl border border-gray-100 p-4 shadow-sm hover:border-purple-200 transition-colors col-span-2 sm:col-span-1">
              <p className="text-xs font-semibold text-gray-500 uppercase">Pending Reviews</p>
              <p className="text-2xl font-bold text-purple-600 mt-1">{summary.pendingReviews ?? 0}</p>
            </Link>
          </div>

          {/* Charts Row */}
          <div className="w-full">

            {/* Bookings Trend Chart */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-500">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                  <h2 className="text-lg font-bold text-gray-900">Bookings Trend</h2>
                </div>
                <div className="relative">
                  <select
                    aria-label="Select booking trend range"
                    value={trendRange}
                    onChange={(e) => handleTrendRangeChange(e.target.value)}
                    className="appearance-none bg-white border border-gray-200 rounded-lg pl-3 pr-8 py-1.5 text-sm text-gray-600 font-medium focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 cursor-pointer"
                  >
                    {TREND_RANGES.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-gray-400 pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              <div className={`h-[250px] w-full transition-opacity ${chartLoading ? "opacity-50" : "opacity-100"}`}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorBookings" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis
                      dataKey="name"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: '#94a3b8', fontSize: 12 }}
                      dy={10}
                    />
                    <YAxis
                      allowDecimals={false}
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: '#94a3b8', fontSize: 12 }}
                    />
                    <Tooltip
                      contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    />
                    <Area
                      type="monotone"
                      dataKey="bookings"
                      stroke="#3b82f6"
                      strokeWidth={3}
                      fillOpacity={1}
                      fill="url(#colorBookings)"
                      activeDot={{ r: 6, fill: '#3b82f6', stroke: '#fff', strokeWidth: 2 }}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Recent Tables Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">

            {/* Recent Quotes */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-500">
                    <FileText className="w-5 h-5" />
                  </div>
                  <h2 className="text-lg font-bold text-gray-900">Recent Quotes</h2>
                </div>
                <Link href="/admin/quotes" className="text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors">
                  View All
                </Link>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="text-gray-500 font-semibold border-b border-gray-100">
                      <th className="pb-3 font-medium">Customer</th>
                      <th className="pb-3 font-medium">Date</th>
                      <th className="pb-3 font-medium">Status</th>
                      <th className="pb-3 font-medium text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentQuotes.map((quote, i) => (
                      <tr key={i} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                        <td className="py-4 font-medium text-gray-900">{quote.customer}</td>
                        <td className="py-4 text-gray-500">{quote.date}</td>
                        <td className="py-4">{getStatusBadge(quote.status)}</td>
                        <td className="py-4 text-gray-900 font-medium text-right">{quote.amount}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Recent Bookings */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center text-green-500">
                    <CalendarDays className="w-5 h-5" />
                  </div>
                  <h2 className="text-lg font-bold text-gray-900">Recent Bookings</h2>
                </div>
                <Link href="/admin/bookings" className="text-sm font-semibold text-blue-600 hover:text-blue-800 transition-colors">
                  View All
                </Link>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="text-gray-500 font-semibold border-b border-gray-100">
                      <th className="pb-3 font-medium">Customer</th>
                      <th className="pb-3 font-medium">Date</th>
                      <th className="pb-3 font-medium">Status</th>
                      <th className="pb-3 font-medium text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentBookings.map((booking, i) => (
                      <tr key={i} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                        <td className="py-4 font-medium text-gray-900">{booking.customer}</td>
                        <td className="py-4 text-gray-500">{booking.date}</td>
                        <td className="py-4">{getStatusBadge(booking.status)}</td>
                        <td className="py-4 text-gray-900 font-medium text-right">{booking.amount}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        </>
      )}
    </div>
  );
}
