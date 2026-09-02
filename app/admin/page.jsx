import fs from 'fs/promises';
import path from 'path';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

async function getData(filename) {
  const dbPath = path.join(process.cwd(), 'data', filename);
  try {
    const fileContent = await fs.readFile(dbPath, 'utf8');
    return JSON.parse(fileContent);
  } catch (error) {
    return [];
  }
}

export default async function AdminDashboard() {
  const bookings = await getData('bookings.json');
  const quotes = await getData('quotes.json');
  const contacts = await getData('contacts.json');

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-display font-bold text-primary-navy mb-8">
          Clearora Admin Dashboard
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Bookings */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
            <h2 className="text-xl font-bold text-primary-navy mb-4 border-b pb-2">Recent Bookings</h2>
            <div className="space-y-4">
              {bookings.length === 0 ? (
                <p className="text-neutral-gray text-sm">No bookings yet.</p>
              ) : (
                bookings.reverse().slice(0, 10).map((b, idx) => (
                  <div key={idx} className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                    <p className="font-bold text-sm">{b.firstName} {b.lastName}</p>
                    <p className="text-xs text-neutral-gray">{b.email} | {b.phone}</p>
                    <p className="text-xs text-accent-teal mt-1 font-semibold">{b.service}</p>
                    <p className="text-[10px] text-neutral-gray mt-2">{new Date(b.createdAt).toLocaleString()}</p>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Quotes */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
            <h2 className="text-xl font-bold text-primary-navy mb-4 border-b pb-2">Quote Requests</h2>
            <div className="space-y-4">
              {quotes.length === 0 ? (
                <p className="text-neutral-gray text-sm">No quote requests yet.</p>
              ) : (
                quotes.reverse().slice(0, 10).map((q, idx) => (
                  <div key={idx} className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                    <p className="font-bold text-sm">{q.name}</p>
                    <p className="text-xs text-neutral-gray">{q.email} | {q.phone}</p>
                    <p className="text-xs text-accent-teal mt-1 font-semibold">{q.service} - {q.propertySize}</p>
                    <p className="text-[10px] text-neutral-gray mt-2">{new Date(q.createdAt).toLocaleString()}</p>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Contacts */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
            <h2 className="text-xl font-bold text-primary-navy mb-4 border-b pb-2">Contact Messages</h2>
            <div className="space-y-4">
              {contacts.length === 0 ? (
                <p className="text-neutral-gray text-sm">No messages yet.</p>
              ) : (
                contacts.reverse().slice(0, 10).map((c, idx) => (
                  <div key={idx} className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                    <p className="font-bold text-sm">{c.name}</p>
                    <p className="text-xs text-neutral-gray">{c.email} | {c.phone}</p>
                    <p className="text-xs mt-1 bg-white p-2 border border-gray-200 rounded">{c.message}</p>
                    <p className="text-[10px] text-neutral-gray mt-2">{new Date(c.createdAt).toLocaleString()}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
        
        <div className="mt-8 text-center">
          <Link href="/" className="text-accent-teal hover:underline text-sm font-semibold">
            &larr; Back to Website
          </Link>
        </div>
      </div>
    </div>
  );
}
