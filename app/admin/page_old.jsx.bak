import Link from 'next/link';
import { 
  LayoutDashboard, 
  CalendarCheck, 
  FileText, 
  MessageSquare, 
  Settings, 
  LogOut, 
  Search, 
  Bell, 
  UserCircle,
  TrendingUp
} from 'lucide-react';

export const dynamic = 'force-dynamic';

async function getAdminToken() {
  try {
    const res = await fetch(`http://localhost:5000/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: "admin@clearora.com", password: "securepassword123" }),
      cache: 'no-store'
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data.data?.token;
  } catch (err) {
    return null;
  }
}

async function fetchSecureData(endpoint, token) {
  if (!token) return [];
  try {
    const res = await fetch(`http://localhost:5000/api${endpoint}`, {
      headers: { 'Authorization': `Bearer ${token}` },
      cache: 'no-store'
    });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data.data) ? data.data : [];
  } catch (err) {
    return [];
  }
}

export default async function AdminDashboard() {
  const token = await getAdminToken();
  const bookings = await fetchSecureData('/bookings', token);
  const quotes = await fetchSecureData('/quotes', token);
  const contacts = await fetchSecureData('/contacts', token);

  return (
    <div className="min-h-screen bg-gray-50 flex">
      
      {/* Sidebar Navigation */}
      <aside className="w-64 bg-primary-navy text-white flex flex-col hidden md:flex sticky top-0 h-screen">
        <div className="p-6 border-b border-white/10">
          <Link href="/" className="font-display font-black text-2xl tracking-tighter">
            Clearora<span className="text-accent-teal">.</span>
          </Link>
          <span className="block text-xs text-white/50 mt-1 uppercase tracking-widest font-semibold">Admin Panel</span>
        </div>
        
        <div className="flex-1 py-6 px-4 space-y-2 overflow-y-auto">
          <a href="#dashboard" className="flex items-center space-x-3 px-4 py-3 bg-accent-teal/10 text-accent-teal rounded-xl font-semibold transition-colors">
            <LayoutDashboard className="w-5 h-5" />
            <span>Dashboard Overview</span>
          </a>
          <a href="#bookings" className="flex items-center space-x-3 px-4 py-3 text-white/70 hover:bg-white/5 hover:text-white rounded-xl font-semibold transition-colors">
            <CalendarCheck className="w-5 h-5" />
            <span>Bookings</span>
          </a>
          <a href="#quotes" className="flex items-center space-x-3 px-4 py-3 text-white/70 hover:bg-white/5 hover:text-white rounded-xl font-semibold transition-colors">
            <FileText className="w-5 h-5" />
            <span>Quote Requests</span>
          </a>
          <a href="#messages" className="flex items-center space-x-3 px-4 py-3 text-white/70 hover:bg-white/5 hover:text-white rounded-xl font-semibold transition-colors">
            <MessageSquare className="w-5 h-5" />
            <span>Contact Messages</span>
          </a>
          <a href="#settings" className="flex items-center space-x-3 px-4 py-3 text-white/70 hover:bg-white/5 hover:text-white rounded-xl font-semibold transition-colors">
            <Settings className="w-5 h-5" />
            <span>Settings</span>
          </a>
        </div>

        <div className="p-4 border-t border-white/10">
          <Link href="/" className="flex items-center space-x-3 px-4 py-3 text-white/70 hover:text-red-400 hover:bg-red-400/10 rounded-xl font-semibold transition-colors">
            <LogOut className="w-5 h-5" />
            <span>Back to Website</span>
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0">
        
        {/* Top Header */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-10 px-8 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <h1 className="text-2xl font-display font-bold text-primary-navy">Overview</h1>
          </div>
          
          <div className="flex items-center space-x-6">
            <div className="relative hidden sm:block">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input 
                type="text" 
                placeholder="Search anything..." 
                className="pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-accent-teal focus:ring-1 focus:ring-accent-teal w-64"
              />
            </div>
            <button className="relative text-gray-400 hover:text-primary-navy transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="flex items-center space-x-3 pl-6 border-l border-gray-200 cursor-pointer group">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-primary-navy group-hover:text-accent-teal transition-colors">Super Admin</p>
                <p className="text-xs text-gray-500">admin@clearora.com</p>
              </div>
              <UserCircle className="w-9 h-9 text-gray-300 group-hover:text-accent-teal transition-colors" />
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-8 overflow-y-auto">
          
          {!token && (
            <div className="bg-red-50 text-red-600 p-4 rounded-xl mb-8 border border-red-100 font-semibold flex items-center justify-between">
              <span>Warning: Could not connect to the backend API or authenticate. Showing offline state.</span>
            </div>
          )}

          {/* KPI Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">Total Bookings</p>
                <p className="text-3xl font-display font-bold text-primary-navy">{bookings.length}</p>
                <p className="text-xs text-emerald-600 font-semibold mt-2 flex items-center">
                  <TrendingUp className="w-3 h-3 mr-1" /> +12% this month
                </p>
              </div>
              <div className="w-12 h-12 bg-blue-50 text-blue-500 rounded-xl flex items-center justify-center">
                <CalendarCheck className="w-6 h-6" />
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">Quote Requests</p>
                <p className="text-3xl font-display font-bold text-primary-navy">{quotes.length}</p>
                <p className="text-xs text-emerald-600 font-semibold mt-2 flex items-center">
                  <TrendingUp className="w-3 h-3 mr-1" /> +5% this month
                </p>
              </div>
              <div className="w-12 h-12 bg-emerald-50 text-emerald-500 rounded-xl flex items-center justify-center">
                <FileText className="w-6 h-6" />
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-1">Unread Messages</p>
                <p className="text-3xl font-display font-bold text-primary-navy">{contacts.length}</p>
                <p className="text-xs text-gray-400 font-semibold mt-2 flex items-center">
                  Awaiting responses
                </p>
              </div>
              <div className="w-12 h-12 bg-amber-50 text-amber-500 rounded-xl flex items-center justify-center">
                <MessageSquare className="w-6 h-6" />
              </div>
            </div>
          </div>

          {/* Tables Section */}
          <div className="space-y-8">
            
            {/* Bookings Table */}
            <div id="bookings" className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden scroll-mt-24">
              <div className="px-6 py-5 border-b border-gray-200 flex justify-between items-center bg-gray-50/50">
                <h2 className="text-lg font-bold text-primary-navy">Recent Bookings</h2>
                <button className="text-sm text-accent-teal font-semibold hover:underline">View All</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-white text-gray-400 text-xs uppercase tracking-wider border-b border-gray-200">
                      <th className="px-6 py-4 font-semibold">Customer</th>
                      <th className="px-6 py-4 font-semibold">Service</th>
                      <th className="px-6 py-4 font-semibold">Date Received</th>
                      <th className="px-6 py-4 font-semibold text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {bookings.length === 0 ? (
                      <tr>
                        <td colSpan="4" className="px-6 py-8 text-center text-gray-500 text-sm">No bookings yet.</td>
                      </tr>
                    ) : (
                      bookings.map((b, idx) => (
                        <tr key={b.id || idx} className="hover:bg-gray-50 transition-colors">
                          <td className="px-6 py-4">
                            <p className="font-bold text-primary-navy text-sm">{b.customer?.full_name}</p>
                            <p className="text-xs text-gray-500">{b.customer?.email}</p>
                          </td>
                          <td className="px-6 py-4">
                            <p className="text-sm font-semibold text-accent-teal">{b.service?.name}</p>
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-500">
                            {new Date(b.created_at).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-4 text-right">
                            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-600 border border-blue-100">
                              {b.status || 'New'}
                            </span>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Quotes Table */}
            <div id="quotes" className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden scroll-mt-24">
              <div className="px-6 py-5 border-b border-gray-200 flex justify-between items-center bg-gray-50/50">
                <h2 className="text-lg font-bold text-primary-navy">Quote Requests</h2>
                <button className="text-sm text-accent-teal font-semibold hover:underline">View All</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-white text-gray-400 text-xs uppercase tracking-wider border-b border-gray-200">
                      <th className="px-6 py-4 font-semibold">Customer</th>
                      <th className="px-6 py-4 font-semibold">Service Details</th>
                      <th className="px-6 py-4 font-semibold">Date Received</th>
                      <th className="px-6 py-4 font-semibold text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {quotes.length === 0 ? (
                      <tr>
                        <td colSpan="4" className="px-6 py-8 text-center text-gray-500 text-sm">No quote requests yet.</td>
                      </tr>
                    ) : (
                      quotes.map((q, idx) => (
                        <tr key={q.id || idx} className="hover:bg-gray-50 transition-colors">
                          <td className="px-6 py-4">
                            <p className="font-bold text-primary-navy text-sm">{q.customer?.full_name}</p>
                            <p className="text-xs text-gray-500">{q.customer?.email}</p>
                            <p className="text-xs text-gray-400 mt-0.5">{q.customer?.phone}</p>
                          </td>
                          <td className="px-6 py-4">
                            <p className="text-sm font-semibold text-accent-teal">{q.service_type || q.service?.name}</p>
                            <p className="text-xs text-gray-500 mt-0.5">{q.address?.property_type} &bull; {q.address?.postal_code}</p>
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-500">
                            {new Date(q.created_at || new Date()).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-4 text-right">
                            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-600 border border-emerald-100">
                              {q.status || 'Pending'}
                            </span>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Contacts Table */}
            <div id="messages" className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden scroll-mt-24">
              <div className="px-6 py-5 border-b border-gray-200 flex justify-between items-center bg-gray-50/50">
                <h2 className="text-lg font-bold text-primary-navy">Contact Messages</h2>
                <button className="text-sm text-accent-teal font-semibold hover:underline">View All</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-white text-gray-400 text-xs uppercase tracking-wider border-b border-gray-200">
                      <th className="px-6 py-4 font-semibold w-1/4">Sender</th>
                      <th className="px-6 py-4 font-semibold w-2/4">Message</th>
                      <th className="px-6 py-4 font-semibold w-1/4 text-right">Date Received</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {contacts.length === 0 ? (
                      <tr>
                        <td colSpan="3" className="px-6 py-8 text-center text-gray-500 text-sm">No messages yet.</td>
                      </tr>
                    ) : (
                      contacts.map((c, idx) => (
                        <tr key={c.id || idx} className="hover:bg-gray-50 transition-colors">
                          <td className="px-6 py-4 align-top">
                            <p className="font-bold text-primary-navy text-sm">{c.name}</p>
                            <p className="text-xs text-gray-500">{c.email}</p>
                          </td>
                          <td className="px-6 py-4 align-top">
                            <p className="text-sm text-gray-700 line-clamp-2 leading-relaxed">{c.message}</p>
                          </td>
                          <td className="px-6 py-4 align-top text-right text-sm text-gray-500">
                            {new Date(c.createdAt || c.created_at).toLocaleDateString()}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}
