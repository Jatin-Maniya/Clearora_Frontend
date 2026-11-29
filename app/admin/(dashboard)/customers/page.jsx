"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import { 
  ChevronDown, 
  ChevronLeft, 
  ChevronRight,
  Search, 
  RotateCcw,
  Plus,
  Calendar,
  User,
  UserPlus,
  Users,
  UserCheck,
  TrendingUp,
  TrendingDown,
  Building2,
  MapPin,
  Loader2
} from "lucide-react";
import { formatUniqueAddresses } from "@/lib/formatAddress";

const AVATAR_COLORS = [
  'bg-blue-100 text-blue-600',
  'bg-green-100 text-green-600',
  'bg-purple-100 text-purple-600',
  'bg-orange-100 text-orange-600',
  'bg-pink-100 text-pink-600',
  'bg-yellow-100 text-yellow-700'
];

let cache = {
  data: [],
  stats: null,
  pagination: { total: 0, page: 1, limit: 10, totalPages: 1 },
  filters: { search: "", dateRange: "All Time", startDate: "", endDate: "" },
  lastFetchedPage: 0
};

export default function AdminCustomers() {
  const router = useRouter();
  
  // State for data
  const [customers, setCustomers] = useState(cache.data);
  const [stats, setStats] = useState(cache.stats);
  const [pagination, setPagination] = useState(cache.pagination);
  const [loading, setLoading] = useState(cache.data.length === 0);
  const lastFetchedPage = useRef(cache.lastFetchedPage);
  
  const observer = useRef();
  const loadMoreRef = useCallback(node => {
    if (loading) return;
    if (observer.current) observer.current.disconnect();
    
    observer.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && customers.length < pagination.total) {
        setPagination(prev => ({ ...prev, page: prev.page + 1 }));
      }
    }, { rootMargin: "100px" });
    
    if (node) observer.current.observe(node);
  }, [loading, customers.length, pagination.total]);
  
  // State for filters
  const [filters, setFilters] = useState(cache.filters);

  // Sync state to cache
  useEffect(() => {
    cache.data = customers;
    cache.stats = stats;
    cache.pagination = pagination;
    cache.filters = filters;
    cache.lastFetchedPage = lastFetchedPage.current;
  }, [customers, stats, pagination, filters]);

  const fetchCustomers = useCallback(async () => {
    if (pagination.page <= lastFetchedPage.current && customers.length > 0) {
      setLoading(false);
      return;
    }
    
    setLoading(true);
    try {
      const apiBase = process.env.NEXT_PUBLIC_API_URL || `http://${window.location.hostname}:5000/api`;
      
      const queryParams = new URLSearchParams({
        page: pagination.page.toString(),
        limit: pagination.limit.toString(),
        ...(filters.search && { search: filters.search }),
        ...(filters.startDate && { startDate: filters.startDate }),
        ...(filters.endDate && { endDate: filters.endDate }),
      });

      const res = await fetch(`${apiBase}/customers?${queryParams.toString()}`, { credentials: "include" });
      
      if (res.status === 401) {
        router.push("/admin/login");
        return;
      }

      const data = await res.json();
      if (data.success) {
        const rawCustomers = Array.isArray(data.data) ? data.data : [];
        const enrichedCustomers = await Promise.all(
          rawCustomers.map(async (c) => {
            if (Array.isArray(c.addresses) || c._count?.addresses === 0) return c;
            try {
              const detailRes = await fetch(`${apiBase}/customers/${c.id}`, { credentials: "include" });
              if (detailRes.ok) {
                const detailJson = await detailRes.json();
                if (detailJson?.success && Array.isArray(detailJson.data?.addresses)) {
                  return { ...c, addresses: detailJson.data.addresses };
                }
              }
            } catch {
              // Fallback gracefully if individual address fetch fails
            }
            return c;
          })
        );
        setCustomers(prev => pagination.page === 1 ? enrichedCustomers : [...prev, ...enrichedCustomers]);
        if (data.meta) {
          setPagination(data.meta.pagination);
          setStats(data.meta.stats);
        }
        lastFetchedPage.current = pagination.page;
      }
    } catch (err) {
      console.error("Error fetching customers:", err);
    } finally {
      setLoading(false);
    }
  }, [pagination.page, pagination.limit, filters, router]);

  useEffect(() => {
    fetchCustomers();
  }, [fetchCustomers]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setCustomers([]);
    lastFetchedPage.current = 0;
    setPagination(prev => ({ ...prev, page: 1 }));
  };

  const resetFilters = () => {
    setFilters({
      search: "",
      dateRange: "All Time",
      startDate: "",
      endDate: ""
    });
    setCustomers([]);
    lastFetchedPage.current = 0;
    setPagination(prev => ({ ...prev, page: 1 }));
  };

  return (
    <div className="max-w-7xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-poppins font-bold text-gray-900">Customers</h1>
          <p className="text-gray-500 text-sm mt-1">View and manage all your customers.</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {/* Total Customers */}
        <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm flex flex-col justify-center">
          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
              <User className="w-6 h-6 text-blue-500" />
            </div>
            <div>
              <p className="text-gray-500 text-xs font-semibold mb-1 uppercase tracking-wide">Total Customers</p>
              <h3 className="text-2xl font-bold text-gray-900 leading-none mb-2">
                {loading && !stats ? (
                  <div className="h-6 bg-gray-200 rounded w-16 animate-pulse mb-1 mt-1"></div>
                ) : (
                  stats?.total?.value || 0
                )}
              </h3>
              {loading && !stats ? (
                <div className="h-3 bg-gray-200 rounded w-24 animate-pulse mt-2"></div>
              ) : stats?.total?.trend !== undefined && (
                <span className={`text-xs font-semibold ${stats.total.trend >= 0 ? 'text-green-600' : 'text-red-500'} flex items-center mt-1`}>
                  {stats.total.trend >= 0 ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
                  {stats.total.trend >= 0 ? '+' : ''}{stats.total.trend}% from last month
                </span>
              )}
            </div>
          </div>
        </div>

        {/* New This Month */}
        <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm flex flex-col justify-center">
          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center shrink-0">
              <UserPlus className="w-6 h-6 text-green-500" />
            </div>
            <div>
              <p className="text-gray-500 text-xs font-semibold mb-1 uppercase tracking-wide">New This Month</p>
              <h3 className="text-2xl font-bold text-gray-900 leading-none mb-2">
                {loading && !stats ? (
                  <div className="h-6 bg-gray-200 rounded w-16 animate-pulse mb-1 mt-1"></div>
                ) : (
                  stats?.newThisMonth?.value || 0
                )}
              </h3>
              {loading && !stats ? (
                <div className="h-3 bg-gray-200 rounded w-24 animate-pulse mt-2"></div>
              ) : stats?.newThisMonth?.trend !== undefined && (
                <span className={`text-xs font-semibold ${stats.newThisMonth.trend >= 0 ? 'text-green-600' : 'text-red-500'} flex items-center mt-1`}>
                  {stats.newThisMonth.trend >= 0 ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
                  {stats.newThisMonth.trend >= 0 ? '+' : ''}{stats.newThisMonth.trend}% from last month
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Active Customers */}
        <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm flex flex-col justify-center">
          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 rounded-full bg-purple-50 flex items-center justify-center shrink-0">
              <Users className="w-6 h-6 text-purple-500" />
            </div>
            <div>
              <p className="text-gray-500 text-xs font-semibold mb-1 uppercase tracking-wide">Active Customers</p>
              <h3 className="text-2xl font-bold text-gray-900 leading-none mb-2">
                {loading && !stats ? (
                  <div className="h-6 bg-gray-200 rounded w-16 animate-pulse mb-1 mt-1"></div>
                ) : (
                  stats?.active?.value || 0
                )}
              </h3>
              {loading && !stats ? (
                <div className="h-3 bg-gray-200 rounded w-24 animate-pulse mt-2"></div>
              ) : stats?.active?.trend !== undefined && (
                <span className={`text-xs font-semibold ${stats.active.trend >= 0 ? 'text-green-600' : 'text-red-500'} flex items-center mt-1`}>
                  {stats.active.trend >= 0 ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
                  {stats.active.trend >= 0 ? '+' : ''}{stats.active.trend}% from last month
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Returning Customers */}
        <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm flex flex-col justify-center">
          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 rounded-full bg-orange-50 flex items-center justify-center shrink-0">
              <UserCheck className="w-6 h-6 text-orange-400" />
            </div>
            <div>
              <p className="text-gray-500 text-xs font-semibold mb-1 uppercase tracking-wide">Returning Customers</p>
              <h3 className="text-2xl font-bold text-gray-900 leading-none mb-2">
                {loading && !stats ? (
                  <div className="h-6 bg-gray-200 rounded w-16 animate-pulse mb-1 mt-1"></div>
                ) : (
                  stats?.returning?.value || 0
                )}
              </h3>
              {loading && !stats ? (
                <div className="h-3 bg-gray-200 rounded w-24 animate-pulse mt-2"></div>
              ) : stats?.returning?.trend !== undefined && (
                <span className={`text-xs font-semibold ${stats.returning.trend >= 0 ? 'text-green-600' : 'text-red-500'} flex items-center mt-1`}>
                  {stats.returning.trend >= 0 ? <TrendingUp className="w-3 h-3 mr-1" /> : <TrendingDown className="w-3 h-3 mr-1" />}
                  {stats.returning.trend >= 0 ? '+' : ''}{stats.returning.trend}% from last month
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="bg-white p-3 rounded-xl border border-gray-100 shadow-sm mb-6 flex flex-wrap gap-3 items-center">
        {/* Date Range */}
        <div className="relative flex-grow sm:flex-grow-0 sm:w-56">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Calendar className="h-4 w-4 text-gray-400" />
          </div>
          <select
            value={filters.dateRange || "All Time"}
            onChange={(e) => {
              const val = e.target.value;
              const today = new Date();
              let start = null;
              let end = null;
              
              if (val === "Today") {
                start = new Date();
                start.setHours(0,0,0,0);
                end = new Date();
                end.setHours(23,59,59,999);
              } else if (val === "Last 7 Days") {
                start = new Date();
                start.setDate(today.getDate() - 7);
                end = new Date();
              } else if (val === "This Month") {
                start = new Date(today.getFullYear(), today.getMonth(), 1);
                end = new Date();
              }

              setFilters(prev => ({
                ...prev,
                dateRange: val,
                startDate: start ? start.toISOString() : "",
                endDate: end ? end.toISOString() : ""
              }));
              setPagination(prev => ({ ...prev, page: 1 }));
            }}
            className="block w-full pl-10 pr-8 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 appearance-none bg-white cursor-pointer"
          >
            <option value="All Time">Select date range</option>
            <option value="Today">Today</option>
            <option value="Last 7 Days">Last 7 Days</option>
            <option value="This Month">This Month</option>
          </select>
          <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none text-gray-500">
            <ChevronDown className="h-4 w-4" />
          </div>
        </div>

        {/* Search Input */}
        <div className="relative flex-grow">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-gray-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
            placeholder="Search customers..."
            value={filters.search}
            onChange={(e) => handleFilterChange("search", e.target.value)}
          />
        </div>

        {/* Reset Button */}
        <button 
          onClick={resetFilters}
          className="flex-shrink-0 flex items-center px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors"
        >
          <RotateCcw className="h-4 w-4 mr-2 text-gray-500" />
          Reset
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto min-h-[400px]">
          <table className="w-full text-left text-sm text-gray-500">
            <thead className="bg-[#f8fafc] text-xs uppercase text-gray-500 font-semibold border-b border-gray-100">
              <tr>
                <th className="px-6 py-4">#</th>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Contact</th>
                <th className="px-6 py-4">
                  <div className="flex items-center cursor-pointer hover:text-gray-700">
                    Joined Date <ChevronDown className="ml-1 w-3 h-3" />
                  </div>
                </th>
                <th className="px-6 py-4">
                  <div className="flex items-center cursor-pointer hover:text-gray-700">
                    Addresses <ChevronDown className="ml-1 w-3 h-3" />
                  </div>
                </th>
                <th className="px-6 py-4">
                  <div className="flex items-center cursor-pointer hover:text-gray-700">
                    Status <ChevronDown className="ml-1 w-3 h-3" />
                  </div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {customers.map((customer, idx) => {
                  // Fake ID logic if real ID is UUID
                  const displayId = "C-" + String(pagination.total - idx).padStart(3, '0');
                  
                  const charCode = customer.full_name?.charCodeAt(0) || 0;
                  const colorClass = AVATAR_COLORS[charCode % AVATAR_COLORS.length];
                  const initial = customer.full_name?.charAt(0).toUpperCase() || '?';
                  const uniqueAddresses = formatUniqueAddresses(customer.addresses);

                  return (
                    <tr key={`${customer.id}-${idx}`} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 font-semibold text-blue-600">{displayId}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm mr-3 ${colorClass}`}>
                            {initial}
                          </div>
                          <div className="font-semibold text-gray-900">{customer.full_name || 'Unknown'}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-gray-600 text-sm">{customer.email}</div>
                        <div className="text-gray-500 text-xs mt-0.5">{customer.phone}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-gray-600 font-medium">
                          {new Date(customer.created_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        {uniqueAddresses.length > 0 ? (
                          <div className="space-y-1.5 max-w-xs">
                            {uniqueAddresses.slice(0, 2).map((addr, aIdx) => (
                              <div key={aIdx} className="flex items-start text-xs text-gray-600">
                                <MapPin className="w-3.5 h-3.5 mr-1.5 mt-0.5 text-gray-400 shrink-0" />
                                <div>
                                  {addr.propertyType && (
                                    <span className="font-semibold text-gray-700">{addr.propertyType} · </span>
                                  )}
                                  <span>{addr.formattedAddress}</span>
                                </div>
                              </div>
                            ))}
                            {uniqueAddresses.length > 2 && (
                              <div className="text-[11px] text-gray-400 pl-5">
                                +{uniqueAddresses.length - 2} more
                              </div>
                            )}
                          </div>
                        ) : (
                          <div className="flex items-center text-gray-400 text-xs">
                            <Building2 className="w-4 h-4 mr-1.5 text-gray-300 shrink-0" />
                            <span>{customer._count?.addresses ? `${customer._count.addresses} on file` : "No address"}</span>
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-3 py-1 inline-flex text-xs font-semibold rounded-full bg-green-100 text-green-700">
                          Active
                        </span>
                      </td>
                    </tr>
                  );
                })}

              {loading && Array.from({ length: pagination.limit || 5 }).map((_, idx) => (
                  <tr key={`skeleton-${idx}`} className="animate-pulse">
                    <td className="px-6 py-4">
                      <div className="h-4 bg-gray-200 rounded w-12"></div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div className="w-8 h-8 rounded-full bg-gray-200 mr-3"></div>
                        <div className="h-4 bg-gray-200 rounded w-32"></div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="h-4 bg-gray-200 rounded w-40 mb-2"></div>
                      <div className="h-3 bg-gray-200 rounded w-24"></div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="h-4 bg-gray-200 rounded w-24"></div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <div className="w-4 h-4 bg-gray-200 rounded mr-2"></div>
                        <div className="h-4 bg-gray-200 rounded w-8"></div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="h-6 bg-gray-200 rounded-full w-16"></div>
                    </td>
                  </tr>
                ))}
              
              {!loading && customers.length === 0 && (
                <tr>
                  <td colSpan="6" className="px-6 py-12 text-center text-gray-500">
                    No customers found matching your criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        {/* Infinite Scroll Sentinel */}
        {customers.length > 0 && customers.length < pagination.total && (
          <div ref={loadMoreRef} className="py-6 flex items-center justify-center">
            {loading && <Loader2 className="w-6 h-6 animate-spin text-gray-500" />}
          </div>
        )}
      </div>
    </div>
  );
}
