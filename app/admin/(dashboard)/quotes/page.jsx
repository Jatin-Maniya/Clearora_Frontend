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
  Clock,
  CheckCircle2,
  Hourglass,
  FileText,
  MoreVertical,
  Loader2,
  MapPin
} from "lucide-react";
import { getApiBase, getFallbackNormalizedServices } from "@/lib/servicesApi";
import { formatAddressParts } from "@/lib/formatAddress";
import AdminDeleteModal from "@/components/AdminDeleteModal";

let cache = {
  data: [],
  stats: null,
  pagination: { total: 0, page: 1, limit: 10, totalPages: 1 },
  filters: { search: "", status: "All Statuses", service: "All Services", dateRange: "All Time", startDate: "", endDate: "" },
  lastFetchedPage: 0
};

export default function AdminQuotes() {
  const router = useRouter();
  
  // State for data
  const [quotes, setQuotes] = useState(cache.data);
  const [stats, setStats] = useState(cache.stats);
  const [pagination, setPagination] = useState(cache.pagination);
  const [loading, setLoading] = useState(cache.data.length === 0);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");
  const lastFetchedPage = useRef(cache.lastFetchedPage);
  
  const observer = useRef();
  const loadMoreRef = useCallback(node => {
    if (loading) return;
    if (observer.current) observer.current.disconnect();
    
    observer.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && quotes.length < pagination.total) {
        setPagination(prev => ({ ...prev, page: prev.page + 1 }));
      }
    }, { rootMargin: "100px" });
    
    if (node) observer.current.observe(node);
  }, [loading, quotes.length, pagination.total]);
  
  // State for filters
  const [filters, setFilters] = useState(cache.filters);
  const [serviceOptions, setServiceOptions] = useState(() =>
    getFallbackNormalizedServices().map((s) => s.name)
  );

  useEffect(() => {
    let active = true;
    const loadServices = async () => {
      try {
        const res = await fetch(`${getApiBase()}/services?all=true`, { credentials: "include" });
        const json = res.ok ? await res.json() : null;
        if (active && json?.success && Array.isArray(json.data) && json.data.length > 0) {
          setServiceOptions(json.data.map((s) => s.name).filter(Boolean));
        }
      } catch {
        // Retain fallback service options
      }
    };
    loadServices();
    return () => { active = false; };
  }, []);

  // Sync state to cache
  useEffect(() => {
    cache.data = quotes;
    cache.stats = stats;
    cache.pagination = pagination;
    cache.filters = filters;
    cache.lastFetchedPage = lastFetchedPage.current;
  }, [quotes, stats, pagination, filters]);

  // Action menu state
  const [openActionMenu, setOpenActionMenu] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);

  const fetchQuotes = useCallback(async () => {
    if (pagination.page <= lastFetchedPage.current && quotes.length > 0) {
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
        ...(filters.status !== "All Statuses" && { status: filters.status }),
        ...(filters.service !== "All Services" && { service: filters.service }),
        ...(filters.startDate && { startDate: filters.startDate }),
        ...(filters.endDate && { endDate: filters.endDate }),
      });

      const res = await fetch(`${apiBase}/quotes?${queryParams.toString()}`, { credentials: "include" });
      
      if (res.status === 401) {
        router.push("/admin/login");
        return;
      }

      const data = await res.json();
      if (data.success) {
        setQuotes(prev => pagination.page === 1 ? data.data : [...prev, ...data.data]);
        if (data.meta) {
          setPagination(data.meta.pagination);
          setStats(data.meta.stats);
        }
        lastFetchedPage.current = pagination.page;
      }
    } catch (err) {
      console.error("Error fetching quotes:", err);
    } finally {
      setLoading(false);
    }
  }, [pagination.page, pagination.limit, filters, router]);

  useEffect(() => {
    fetchQuotes();
  }, [fetchQuotes]);

  const updateStatus = async (id, newStatus) => {
    setUpdatingId(id);
    setOpenActionMenu(null); // Close menu
    try {
      const apiBase = process.env.NEXT_PUBLIC_API_URL || `http://${window.location.hostname}:5000/api`;
      const res = await fetch(`${apiBase}/quotes/${id}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
        credentials: "include"
      });
      
      if (res.ok) {
        setQuotes((prev) => prev.map((q) => (q.id === id ? { ...q, status: newStatus } : q)));
      } else {
        alert("Failed to update status");
      }
    } catch (err) {
      console.error(err);
      alert("Failed to update status");
    } finally {
      setUpdatingId(null);
    }
  };

  const openDeleteModal = (quote) => {
    setOpenActionMenu(null);
    setDeleteError("");
    const customerName = quote.customer?.full_name || "Customer";
    const serviceName = quote.service?.name || "Quote";
    setDeleteTarget({
      id: quote.id,
      label: `${customerName} — ${serviceName}`,
    });
  };

  const closeDeleteModal = () => {
    if (isDeleting) return;
    setDeleteTarget(null);
    setDeleteError("");
  };

  const confirmDeleteQuote = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    setDeleteError("");
    setUpdatingId(deleteTarget.id);
    try {
      const apiBase = process.env.NEXT_PUBLIC_API_URL || `http://${window.location.hostname}:5000/api`;
      const res = await fetch(`${apiBase}/quotes/${deleteTarget.id}`, {
        method: "DELETE",
        credentials: "include"
      });
      if (res.ok) {
        setQuotes((prev) => prev.filter((q) => q.id !== deleteTarget.id));
        setDeleteTarget(null);
      } else {
        const data = await res.json().catch(() => ({}));
        setDeleteError(data.message || "Failed to delete quote.");
      }
    } catch (err) {
      console.error(err);
      setDeleteError("Network error while deleting quote.");
    } finally {
      setIsDeleting(false);
      setUpdatingId(null);
    }
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setQuotes([]);
    lastFetchedPage.current = 0;
    setPagination(prev => ({ ...prev, page: 1 }));
  };

  const resetFilters = () => {
    setFilters({
      search: "",
      status: "All Statuses",
      service: "All Services",
      dateRange: "All Time",
      startDate: "",
      endDate: ""
    });
    setQuotes([]);
    lastFetchedPage.current = 0;
    setPagination(prev => ({ ...prev, page: 1 }));
  };

  return (
    <div className="max-w-7xl mx-auto pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-poppins font-bold text-gray-900">Quote Requests</h1>
          <p className="text-gray-500 text-sm mt-1">Manage and track all quote requests from customers.</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {/* Total Quotes */}
        <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm flex flex-col justify-center">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center">
              <FileText className="w-6 h-6 text-blue-500" />
            </div>
            <div>
              <p className="text-gray-500 text-xs font-semibold mb-1 uppercase tracking-wide">Total Quotes</p>
              <h3 className="text-2xl font-bold text-gray-900">
                {loading && !stats ? (
                  <div className="h-6 bg-gray-200 rounded w-16 animate-pulse mt-1"></div>
                ) : (
                  stats?.total?.value || 0
                )}
              </h3>
            </div>
          </div>
        </div>

        {/* New Requests */}
        <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm flex flex-col justify-center">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center">
              <Clock className="w-6 h-6 text-green-500" />
            </div>
            <div>
              <p className="text-gray-500 text-xs font-semibold mb-1 uppercase tracking-wide">New Requests</p>
              <h3 className="text-2xl font-bold text-gray-900">
                {loading && !stats ? (
                  <div className="h-6 bg-gray-200 rounded w-16 animate-pulse mt-1"></div>
                ) : (
                  stats?.newRequests?.value || 0
                )}
              </h3>
            </div>
          </div>
        </div>

        {/* Pending */}
        <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm flex flex-col justify-center">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-full bg-orange-50 flex items-center justify-center">
              <Hourglass className="w-6 h-6 text-orange-400" />
            </div>
            <div>
              <p className="text-gray-500 text-xs font-semibold mb-1 uppercase tracking-wide">Pending</p>
              <h3 className="text-2xl font-bold text-gray-900">
                {loading && !stats ? (
                  <div className="h-6 bg-gray-200 rounded w-16 animate-pulse mt-1"></div>
                ) : (
                  stats?.pending?.value || 0
                )}
              </h3>
            </div>
          </div>
        </div>

        {/* Converted */}
        <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm flex flex-col justify-center">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-full bg-purple-50 flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 text-purple-500" />
            </div>
            <div>
              <p className="text-gray-500 text-xs font-semibold mb-1 uppercase tracking-wide">Converted</p>
              <h3 className="text-2xl font-bold text-gray-900">
                {loading && !stats ? (
                  <div className="h-6 bg-gray-200 rounded w-16 animate-pulse mt-1"></div>
                ) : (
                  stats?.converted?.value || 0
                )}
              </h3>
            </div>
          </div>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="bg-white p-3 rounded-xl border border-gray-100 shadow-sm mb-6 flex flex-wrap gap-3 items-center">
        {/* Date Range */}
        <div className="relative flex-grow sm:flex-grow-0 sm:w-48">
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
            <option value="All Time">All Time</option>
            <option value="Today">Today</option>
            <option value="Last 7 Days">Last 7 Days</option>
            <option value="This Month">This Month</option>
          </select>
          <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none text-gray-500">
            <ChevronDown className="h-4 w-4" />
          </div>
        </div>

        {/* Statuses Dropdown */}
        <div className="relative flex-grow sm:flex-grow-0 sm:w-40">
          <select 
            value={filters.status}
            onChange={(e) => handleFilterChange("status", e.target.value)}
            className="block w-full pl-3 pr-10 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 appearance-none bg-white"
          >
            <option>All Statuses</option>
            <option>New</option>
            <option>Contacted</option>
            <option>Quoted</option>
            <option>Converted</option>
            <option>Cancelled</option>
          </select>
          <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none text-gray-500">
            <ChevronDown className="h-4 w-4" />
          </div>
        </div>

        {/* Services Dropdown */}
        <div className="relative flex-grow sm:flex-grow-0 sm:w-40">
          <select 
            value={filters.service}
            onChange={(e) => handleFilterChange("service", e.target.value)}
            className="block w-full pl-3 pr-10 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 appearance-none bg-white"
          >
            <option>All Services</option>
            {serviceOptions.map((name) => (
              <option key={name} value={name}>{name}</option>
            ))}
          </select>
          <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none text-gray-500">
            <ChevronDown className="h-4 w-4" />
          </div>
        </div>

        {/* Reset Button */}
        <button 
          onClick={resetFilters}
          className="flex-shrink-0 flex items-center px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors"
        >
          <RotateCcw className="h-4 w-4 mr-2 text-gray-500" />
          Reset
        </button>

        {/* Search Input */}
        <div className="relative flex-grow">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-gray-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
            placeholder="Search quotes..."
            value={filters.search}
            onChange={(e) => handleFilterChange("search", e.target.value)}
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto min-h-[400px]">
          <table className="w-full text-left text-sm text-gray-500">
            <thead className="bg-[#f8fafc] text-xs uppercase text-gray-500 font-semibold border-b border-gray-100">
              <tr>
                <th className="px-6 py-4">#</th>
                <th className="px-6 py-4">
                  <div className="flex items-center cursor-pointer hover:text-gray-700">
                    Date <ChevronDown className="ml-1 w-3 h-3" />
                  </div>
                </th>
                <th className="px-6 py-4">
                  <div className="flex items-center cursor-pointer hover:text-gray-700">
                    Customer <ChevronDown className="ml-1 w-3 h-3" />
                  </div>
                </th>
                <th className="px-6 py-4">
                  <div className="flex items-center cursor-pointer hover:text-gray-700">
                    Service <ChevronDown className="ml-1 w-3 h-3" />
                  </div>
                </th>
                <th className="px-6 py-4">
                  <div className="flex items-center cursor-pointer hover:text-gray-700">
                    Details <ChevronDown className="ml-1 w-3 h-3" />
                  </div>
                </th>
                <th className="px-6 py-4">
                  <div className="flex items-center cursor-pointer hover:text-gray-700">
                    Status <ChevronDown className="ml-1 w-3 h-3" />
                  </div>
                </th>
                <th className="px-6 py-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {quotes.map((quote, idx) => {
                  // Fake ID logic if real ID is UUID
                  const displayId = "Q-" + String(pagination.total - idx).padStart(3, '0');
                  const { propertyType, formattedAddress } = formatAddressParts(quote.address);
                  
                  return (
                    <tr key={`${quote.id}-${idx}`} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 font-semibold text-blue-600">{displayId}</td>
                      <td className="px-6 py-4">
                        <div className="font-medium text-gray-900">{new Date(quote.created_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</div>
                        <div className="text-gray-400 text-xs mt-1">{new Date(quote.created_at).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', hour12: true })}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="font-semibold text-gray-900">{quote.customer?.full_name || 'Unknown'}</div>
                        <div className="text-gray-500 text-xs mt-0.5">{quote.customer?.email}</div>
                        <div className="text-gray-500 text-xs mt-0.5">{quote.customer?.phone}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="font-semibold text-gray-900">{quote.service?.name}</div>
                        <div className="text-gray-500 text-xs mt-0.5">{quote.cleaning_frequency}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-gray-700 text-sm font-medium">
                          {quote.bedrooms} Bed, {quote.bathrooms} Bath{propertyType ? ` · ${propertyType}` : ""}
                        </div>
                        {formattedAddress && (
                          <div className="flex items-start text-gray-500 text-xs mt-1 max-w-xs">
                            <MapPin className="w-3.5 h-3.5 mr-1 mt-0.5 text-gray-400 shrink-0" />
                            <span>{formattedAddress}</span>
                          </div>
                        )}
                        {quote.preferred_date && (
                          <div className="text-gray-400 text-xs mt-0.5">Pref: {quote.preferred_date} {quote.preferred_time || ""}</div>
                        )}
                        {quote.additional_requirements && (
                          <div className="text-gray-500 text-xs mt-1 max-w-xs line-clamp-2" title={quote.additional_requirements}>
                            {quote.additional_requirements}
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 inline-flex text-xs font-semibold rounded-full ${
                          quote.status === "New" ? "bg-[#e0e7ff] text-[#4338ca]" :
                          quote.status === "Contacted" || quote.status === "Quoted" ? "bg-[#ffedd5] text-[#9a3412]" :
                          quote.status === "Converted" ? "bg-purple-100 text-purple-800" :
                          "bg-gray-100 text-gray-800"
                        }`}>
                          {quote.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center relative">
                        <button 
                          onClick={() => setOpenActionMenu(openActionMenu === quote.id ? null : quote.id)}
                          className="text-gray-400 hover:text-gray-700 p-1 rounded-md hover:bg-gray-100 transition-colors"
                        >
                          {updatingId === quote.id ? <Loader2 className="w-5 h-5 animate-spin" /> : <MoreVertical className="w-5 h-5" />}
                        </button>
                        
                        {/* Action Menu Dropdown */}
                        {openActionMenu === quote.id && (
                          <>
                            <div className="fixed inset-0 z-10" onClick={() => setOpenActionMenu(null)}></div>
                            <div className="absolute right-8 top-10 w-44 bg-white rounded-lg shadow-lg border border-gray-100 z-20 py-1 flex flex-col items-start overflow-hidden origin-top-right animate-in fade-in zoom-in-95 duration-100">
                              <div className="px-3 py-1.5 text-xs font-bold text-gray-400 uppercase tracking-wider w-full text-left">Update Status</div>
                              {["New", "Contacted", "Quoted", "Converted", "Cancelled"].map(s => (
                                <button
                                  key={s}
                                  onClick={() => updateStatus(quote.id, s)}
                                  className={`w-full text-left px-4 py-1.5 text-sm hover:bg-gray-50 transition-colors ${quote.status === s ? 'text-blue-600 font-medium bg-blue-50/50' : 'text-gray-700'}`}
                                >
                                  {s === "Converted" ? "Convert to Booking" : s}
                                </button>
                              ))}
                              <div className="w-full border-t border-gray-100 my-1"></div>
                              <button
                                onClick={() => openDeleteModal(quote)}
                                className="w-full text-left px-4 py-1.5 text-sm text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                              >
                                Delete Quote
                              </button>
                            </div>
                          </>
                        )}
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
                      <div className="h-4 bg-gray-200 rounded w-24 mb-2"></div>
                      <div className="h-3 bg-gray-200 rounded w-16"></div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="h-4 bg-gray-200 rounded w-32 mb-2"></div>
                      <div className="h-3 bg-gray-200 rounded w-24 mb-1"></div>
                      <div className="h-3 bg-gray-200 rounded w-24"></div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="h-4 bg-gray-200 rounded w-28 mb-2"></div>
                      <div className="h-3 bg-gray-200 rounded w-20"></div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="h-4 bg-gray-200 rounded w-24"></div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="h-6 bg-gray-200 rounded-full w-20"></div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="h-6 bg-gray-200 rounded w-6 mx-auto"></div>
                    </td>
                  </tr>
                ))}
              
              {!loading && quotes.length === 0 && (
                <tr>
                  <td colSpan="7" className="px-6 py-12 text-center text-gray-500">
                    No quotes found matching your criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        {/* Infinite Scroll Sentinel */}
        {quotes.length > 0 && quotes.length < pagination.total && (
          <div ref={loadMoreRef} className="py-6 flex items-center justify-center">
            {loading && <Loader2 className="w-6 h-6 animate-spin text-gray-500" />}
          </div>
        )}
      </div>

      <AdminDeleteModal
        isOpen={Boolean(deleteTarget)}
        title="Delete Quote"
        message="Are you sure you want to delete this quote request? This action cannot be undone."
        itemLabel={deleteTarget?.label || ""}
        confirmText="Delete Quote"
        isDeleting={isDeleting}
        error={deleteError}
        onConfirm={confirmDeleteQuote}
        onCancel={closeDeleteModal}
      />
    </div>
  );
}
