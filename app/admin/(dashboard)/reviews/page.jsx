"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Star, CheckCircle2, XCircle, Trash2, Loader2 } from "lucide-react";
import AdminDeleteModal from "@/components/AdminDeleteModal";

export default function AdminReviewsPage() {
  const router = useRouter();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  const fetchReviews = useCallback(async () => {
    try {
      const apiBase = process.env.NEXT_PUBLIC_API_URL || `http://${window.location.hostname}:5000/api`;
      const res = await fetch(`${apiBase}/reviews?all=true`, { credentials: "include" });
      if (res.status === 401) {
        router.push("/admin/login");
        return;
      }
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        setReviews(json.data);
      }
    } catch (err) {
      console.error("Error fetching reviews:", err);
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    let active = true;
    const apiBase = process.env.NEXT_PUBLIC_API_URL || `http://${window.location.hostname}:5000/api`;
    fetch(`${apiBase}/reviews?all=true`, { credentials: "include" })
      .then((res) => {
        if (res.status === 401) {
          router.push("/admin/login");
          return null;
        }
        return res.json();
      })
      .then((json) => {
        if (active && json?.success && Array.isArray(json.data)) {
          setReviews(json.data);
        }
      })
      .catch((err) => console.error("Error fetching reviews:", err))
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [router]);

  const toggleApproval = async (id, nextApproved) => {
    setUpdatingId(id);
    try {
      const apiBase = process.env.NEXT_PUBLIC_API_URL || `http://${window.location.hostname}:5000/api`;
      const res = await fetch(`${apiBase}/reviews/${id}/approve`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ is_approved: nextApproved }),
      });
      if (res.ok) {
        await fetchReviews();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setUpdatingId(null);
    }
  };

  const openDeleteModal = (rev) => {
    setDeleteError("");
    setDeleteTarget({
      id: rev.id,
      label: `${rev.customer_name || "Customer"}${rev.location ? ` (${rev.location})` : ""}`,
    });
  };

  const closeDeleteModal = () => {
    if (isDeleting) return;
    setDeleteTarget(null);
    setDeleteError("");
  };

  const confirmDeleteReview = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    setDeleteError("");
    setUpdatingId(deleteTarget.id);
    try {
      const apiBase = process.env.NEXT_PUBLIC_API_URL || `http://${window.location.hostname}:5000/api`;
      const res = await fetch(`${apiBase}/reviews/${deleteTarget.id}`, {
        method: "DELETE",
        credentials: "include",
      });
      if (res.ok) {
        setDeleteTarget(null);
        await fetchReviews();
      } else {
        const data = await res.json().catch(() => ({}));
        setDeleteError(data.message || "Failed to delete review.");
      }
    } catch (err) {
      console.error(err);
      setDeleteError("Network error while deleting review.");
    } finally {
      setIsDeleting(false);
      setUpdatingId(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto pb-12">
      <div className="mb-8">
        <h1 className="text-3xl font-poppins font-bold text-gray-900">Reviews Moderation</h1>
        <p className="text-gray-500 text-sm mt-1">Approve or remove customer reviews before they appear publicly.</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-600">
            <thead className="bg-[#f8fafc] text-xs uppercase text-gray-500 font-semibold border-b border-gray-100">
              <tr>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Rating</th>
                <th className="px-6 py-4">Review</th>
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
              ) : reviews.length === 0 ? (
                <tr>
                  <td colSpan="5" className="px-6 py-12 text-center text-gray-500">
                    No customer reviews yet.
                  </td>
                </tr>
              ) : (
                reviews.map((rev) => (
                  <tr key={rev.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="font-semibold text-gray-900">{rev.customer_name}</div>
                      <div className="text-xs text-gray-400">{rev.location}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center text-amber-500">
                        {[...Array(rev.rating || 5)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-current" />
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-4 max-w-md">
                      <p className="text-gray-700 text-sm">{rev.review_text}</p>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          rev.is_approved ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {rev.is_approved ? "Approved" : "Pending"}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center space-x-2">
                        {updatingId === rev.id ? (
                          <Loader2 className="w-4 h-4 animate-spin text-gray-500" />
                        ) : (
                          <>
                            <button
                              onClick={() => toggleApproval(rev.id, !rev.is_approved)}
                              className={`p-1.5 rounded-lg cursor-pointer ${
                                rev.is_approved
                                  ? "text-amber-600 hover:bg-amber-50"
                                  : "text-green-600 hover:bg-green-50"
                              }`}
                              title={rev.is_approved ? "Unapprove" : "Approve"}
                            >
                              {rev.is_approved ? <XCircle className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}
                            </button>
                            <button
                              onClick={() => openDeleteModal(rev)}
                              className="p-1.5 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg cursor-pointer"
                              title="Delete"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </>
                        )}
                      </div>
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
        title="Delete Review"
        message="Are you sure you want to delete this customer review? This action cannot be undone."
        itemLabel={deleteTarget?.label || ""}
        confirmText="Delete Review"
        isDeleting={isDeleting}
        error={deleteError}
        onConfirm={confirmDeleteReview}
        onCancel={closeDeleteModal}
      />
    </div>
  );
}
