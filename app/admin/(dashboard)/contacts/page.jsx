"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Search, Trash2, Loader2, Mail } from "lucide-react";
import AdminDeleteModal from "@/components/AdminDeleteModal";

const CONTACT_STATUSES = ["New", "Read", "Replied", "Resolved", "Archived"];

export default function AdminContactsPage() {
  const router = useRouter();
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [updatingId, setUpdatingId] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  const fetchMessages = useCallback(async () => {
    try {
      const apiBase = process.env.NEXT_PUBLIC_API_URL || `http://${window.location.hostname}:5000/api`;
      const params = new URLSearchParams({
        ...(statusFilter !== "All" && { status: statusFilter }),
        ...(search && { search }),
      });
      const res = await fetch(`${apiBase}/contact?${params.toString()}`, { credentials: "include" });
      if (res.status === 401) {
        router.push("/admin/login");
        return;
      }
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        setMessages(json.data);
      }
    } catch (err) {
      console.error("Error fetching contact messages:", err);
    } finally {
      setLoading(false);
    }
  }, [statusFilter, search, router]);

  useEffect(() => {
    let active = true;
    const apiBase = process.env.NEXT_PUBLIC_API_URL || `http://${window.location.hostname}:5000/api`;
    const params = new URLSearchParams({
      ...(statusFilter !== "All" && { status: statusFilter }),
      ...(search && { search }),
    });
    fetch(`${apiBase}/contact?${params.toString()}`, { credentials: "include" })
      .then((res) => {
        if (res.status === 401) {
          router.push("/admin/login");
          return null;
        }
        return res.json();
      })
      .then((json) => {
        if (active && json?.success && Array.isArray(json.data)) {
          setMessages(json.data);
        }
      })
      .catch((err) => console.error("Error fetching contact messages:", err))
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [statusFilter, search, router]);

  const updateStatus = async (id, status) => {
    setUpdatingId(id);
    try {
      const apiBase = process.env.NEXT_PUBLIC_API_URL || `http://${window.location.hostname}:5000/api`;
      const res = await fetch(`${apiBase}/contact/${id}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        await fetchMessages();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setUpdatingId(null);
    }
  };

  const openDeleteModal = (msg) => {
    setDeleteError("");
    setDeleteTarget({
      id: msg.id,
      label: `${msg.name || "Contact"}${msg.email ? ` (${msg.email})` : ""}`,
    });
  };

  const closeDeleteModal = () => {
    if (isDeleting) return;
    setDeleteTarget(null);
    setDeleteError("");
  };

  const confirmDeleteMessage = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    setDeleteError("");
    setUpdatingId(deleteTarget.id);
    try {
      const apiBase = process.env.NEXT_PUBLIC_API_URL || `http://${window.location.hostname}:5000/api`;
      const res = await fetch(`${apiBase}/contact/${deleteTarget.id}`, {
        method: "DELETE",
        credentials: "include",
      });
      if (res.ok) {
        setDeleteTarget(null);
        await fetchMessages();
      } else {
        const data = await res.json().catch(() => ({}));
        setDeleteError(data.message || "Failed to delete contact inquiry.");
      }
    } catch (err) {
      console.error(err);
      setDeleteError("Network error while deleting contact inquiry.");
    } finally {
      setIsDeleting(false);
      setUpdatingId(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto pb-12">
      <div className="mb-8">
        <h1 className="text-3xl font-poppins font-bold text-gray-900">Contact Inquiries</h1>
        <p className="text-gray-500 text-sm mt-1">Review and track messages submitted through the Contact page.</p>
      </div>

      <div className="bg-white p-3 rounded-xl border border-gray-100 shadow-sm mb-6 flex flex-wrap gap-3 items-center">
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 bg-white"
        >
          <option value="All">All Statuses</option>
          {CONTACT_STATUSES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>

        <div className="relative flex-grow">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Search by name, email, or message..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="block w-full pl-10 pr-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-600"
          />
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-600">
            <thead className="bg-[#f8fafc] text-xs uppercase text-gray-500 font-semibold border-b border-gray-100">
              <tr>
                <th className="px-6 py-4">Sender</th>
                <th className="px-6 py-4">Message</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr>
                  <td colSpan="5" className="px-6 py-12 text-center">
                    <Loader2 className="w-6 h-6 animate-spin text-blue-600 mx-auto" />
                  </td>
                </tr>
              ) : messages.length === 0 ? (
                <tr>
                  <td colSpan="5" className="px-6 py-12 text-center text-gray-500">
                    No contact messages found.
                  </td>
                </tr>
              ) : (
                messages.map((msg) => (
                  <tr key={msg.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2.5">
                        <Mail className="w-4 h-4 text-blue-500 shrink-0" />
                        <div>
                          <div className="font-semibold text-gray-900">{msg.name}</div>
                          <div className="text-xs text-gray-500">{msg.email}</div>
                          <div className="text-xs text-gray-400">{msg.phone}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 max-w-md">
                      <p className="text-gray-700 text-sm whitespace-pre-line">{msg.message}</p>
                    </td>
                    <td className="px-6 py-4 text-xs text-gray-500">
                      {new Date(msg.created_at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                    </td>
                    <td className="px-6 py-4">
                      <select
                        disabled={updatingId === msg.id}
                        value={msg.status}
                        onChange={(e) => updateStatus(msg.id, e.target.value)}
                        className="border border-gray-200 rounded-lg px-2.5 py-1.5 text-xs font-semibold bg-white cursor-pointer"
                      >
                        {CONTACT_STATUSES.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => openDeleteModal(msg)}
                        disabled={updatingId === msg.id}
                        className="p-1.5 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg cursor-pointer"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <AdminDeleteModal
        isOpen={Boolean(deleteTarget)}
        title="Delete Contact Inquiry"
        message="Are you sure you want to delete this contact inquiry? This action cannot be undone."
        itemLabel={deleteTarget?.label || ""}
        confirmText="Delete Inquiry"
        isDeleting={isDeleting}
        error={deleteError}
        onConfirm={confirmDeleteMessage}
        onCancel={closeDeleteModal}
      />
    </div>
  );
}
