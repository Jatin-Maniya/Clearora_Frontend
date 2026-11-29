"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Plus, Pencil, Trash2, Loader2, Briefcase, X } from "lucide-react";
import { clearServicesCache } from "@/lib/servicesApi";
import { validateMinText, validateRequired } from "@/lib/formValidation";
import FieldError from "@/components/FieldError";
import AdminDeleteModal from "@/components/AdminDeleteModal";

const PRICING_TYPES = ["starting_price", "hourly", "custom", "quote_required"];

export default function AdminServicesPage() {
  const router = useRouter();
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingService, setEditingService] = useState(null);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");
  const [form, setForm] = useState({
    name: "",
    slug: "",
    description: "",
    benefits: "",
    inclusions: "",
    base_price: "120",
    pricing_type: "starting_price",
    is_active: true,
  });

  const fetchServices = useCallback(async (showSpinner = true) => {
    if (showSpinner) setLoading(true);
    try {
      const apiBase = process.env.NEXT_PUBLIC_API_URL || `http://${window.location.hostname}:5000/api`;
      const res = await fetch(`${apiBase}/services?all=true`, { credentials: "include" });
      if (res.status === 401) {
        router.push("/admin/login");
        return;
      }
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        setServices(json.data);
      }
    } catch (err) {
      console.error("Error fetching services:", err);
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    let active = true;
    const apiBase = process.env.NEXT_PUBLIC_API_URL || `http://${window.location.hostname}:5000/api`;
    fetch(`${apiBase}/services?all=true`, { credentials: "include" })
      .then((res) => {
        if (res.status === 401) {
          router.push("/admin/login");
          return null;
        }
        return res.json();
      })
      .then((json) => {
        if (active && json?.success && Array.isArray(json.data)) {
          setServices(json.data);
        }
      })
      .catch((err) => console.error("Error fetching services:", err))
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [router]);

  const openCreateModal = () => {
    setEditingService(null);
    setErrorMsg("");
    setFieldErrors({});
    setForm({
      name: "",
      slug: "",
      description: "",
      benefits: "",
      inclusions: "",
      base_price: "120",
      pricing_type: "starting_price",
      is_active: true,
    });
    setModalOpen(true);
  };

  const openEditModal = (svc) => {
    setEditingService(svc);
    setErrorMsg("");
    setFieldErrors({});
    setForm({
      name: svc.name || "",
      slug: svc.slug || "",
      description: svc.description || "",
      benefits: Array.isArray(svc.benefits) ? svc.benefits.join(", ") : "",
      inclusions: Array.isArray(svc.inclusions) ? svc.inclusions.join(", ") : "",
      base_price: String(svc.base_price ?? 120),
      pricing_type: svc.pricing_type || "starting_price",
      is_active: svc.is_active ?? true,
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    const errors = {};
    const nameErr = validateMinText(form.name, 2, "Service Name");
    if (nameErr) errors.name = nameErr;
    const descErr = validateRequired(form.description, "Description");
    if (descErr) errors.description = descErr;
    const priceNum = Number(form.base_price);
    if (!String(form.base_price).trim() || Number.isNaN(priceNum) || priceNum <= 0) {
      errors.base_price = "Base Price must be greater than 0.";
    }
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }
    setFieldErrors({});
    setSaving(true);
    const slug =
      form.slug.trim() ||
      form.name.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

    const payload = {
      name: form.name.trim(),
      slug,
      description: form.description.trim(),
      benefits: form.benefits.split(",").map((s) => s.trim()).filter(Boolean),
      inclusions: form.inclusions.split(",").map((s) => s.trim()).filter(Boolean),
      base_price: Number(form.base_price) || 100,
      pricing_type: form.pricing_type,
      is_active: Boolean(form.is_active),
    };

    try {
      const apiBase = process.env.NEXT_PUBLIC_API_URL || `http://${window.location.hostname}:5000/api`;
      const url = editingService ? `${apiBase}/services/${editingService.id}` : `${apiBase}/services`;
      const method = editingService ? "PATCH" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(payload),
      });
      if (res.status === 401) {
        router.push("/admin/login");
        return;
      }
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        clearServicesCache();
        setModalOpen(false);
        await fetchServices();
      } else {
        setErrorMsg(data.message || "Failed to save service.");
      }
    } catch (err) {
      console.error(err);
      setErrorMsg("Network error saving service.");
    } finally {
      setSaving(false);
    }
  };

  const openDeleteModal = (svc) => {
    setDeleteError("");
    setDeleteTarget({
      id: svc.id,
      label: svc.name || "Service",
    });
  };

  const closeDeleteModal = () => {
    if (isDeleting) return;
    setDeleteTarget(null);
    setDeleteError("");
  };

  const confirmDeleteService = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    setDeleteError("");
    try {
      const apiBase = process.env.NEXT_PUBLIC_API_URL || `http://${window.location.hostname}:5000/api`;
      const res = await fetch(`${apiBase}/services/${deleteTarget.id}`, {
        method: "DELETE",
        credentials: "include",
      });
      if (res.ok) {
        clearServicesCache();
        setDeleteTarget(null);
        await fetchServices();
      } else {
        const data = await res.json().catch(() => ({}));
        setDeleteError(data.message || "Failed to delete service.");
      }
    } catch (err) {
      console.error(err);
      setDeleteError("Network error while deleting service.");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto pb-12">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-poppins font-bold text-gray-900">Services</h1>
          <p className="text-gray-500 text-sm mt-1">Manage cleaning services, pricing types, and availability.</p>
        </div>
        <button
          onClick={openCreateModal}
          className="inline-flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2.5 rounded-xl text-sm shadow-sm cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Service</span>
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-gray-600">
            <thead className="bg-[#f8fafc] text-xs uppercase text-gray-500 font-semibold border-b border-gray-100">
              <tr>
                <th className="px-6 py-4">Service</th>
                <th className="px-6 py-4">Slug</th>
                <th className="px-6 py-4">Base Price</th>
                <th className="px-6 py-4">Pricing Type</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr>
                  <td colSpan="6" className="px-6 py-12 text-center">
                    <Loader2 className="w-6 h-6 animate-spin text-blue-600 mx-auto" />
                  </td>
                </tr>
              ) : services.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-6 py-12 text-center text-gray-500">
                    No services found.
                  </td>
                </tr>
              ) : (
                services.map((svc) => (
                  <tr key={svc.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                          <Briefcase className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="font-semibold text-gray-900">{svc.name}</div>
                          <div className="text-xs text-gray-400 line-clamp-1 max-w-xs">{svc.description}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-mono text-xs text-gray-500">{svc.slug}</td>
                    <td className="px-6 py-4 font-semibold text-gray-900">£{svc.base_price}</td>
                    <td className="px-6 py-4">
                      <span className="px-2.5 py-1 text-xs rounded-full bg-gray-100 text-gray-700 font-medium">
                        {svc.pricing_type}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-2.5 py-1 text-xs rounded-full font-semibold ${
                          svc.is_active ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"
                        }`}
                      >
                        {svc.is_active ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center space-x-2">
                        <button
                          onClick={() => openEditModal(svc)}
                          className="p-1.5 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg cursor-pointer"
                          title="Edit"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => openDeleteModal(svc)}
                          className="p-1.5 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded-lg cursor-pointer"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              {editingService ? "Edit Service" : "Add Service"}
            </h2>
            {errorMsg && (
              <div className="mb-4 bg-red-50 text-red-600 px-3 py-2 rounded-lg text-xs font-semibold">
                {errorMsg}
              </div>
            )}
            <form noValidate onSubmit={handleSave} className="space-y-4 text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Name *</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => {
                      setForm({ ...form, name: e.target.value });
                      setFieldErrors((prev) => (prev.name ? { ...prev, name: "" } : prev));
                    }}
                    className={`w-full border rounded-lg px-3 py-2 ${fieldErrors.name ? "border-red-500" : "border-gray-200"}`}
                  />
                  <FieldError message={fieldErrors.name} />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Slug</label>
                  <input
                    type="text"
                    value={form.slug}
                    onChange={(e) => setForm({ ...form, slug: e.target.value })}
                    placeholder="auto-generated"
                    className="w-full border border-gray-200 rounded-lg px-3 py-2"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Description *</label>
                <textarea
                  rows={2}
                  value={form.description}
                  onChange={(e) => {
                    setForm({ ...form, description: e.target.value });
                    setFieldErrors((prev) => (prev.description ? { ...prev, description: "" } : prev));
                  }}
                  className={`w-full border rounded-lg px-3 py-2 ${fieldErrors.description ? "border-red-500" : "border-gray-200"}`}
                />
                <FieldError message={fieldErrors.description} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Base Price (£) *</label>
                  <input
                    type="number"
                    min="1"
                    step="0.01"
                    value={form.base_price}
                    onChange={(e) => {
                      setForm({ ...form, base_price: e.target.value });
                      setFieldErrors((prev) => (prev.base_price ? { ...prev, base_price: "" } : prev));
                    }}
                    className={`w-full border rounded-lg px-3 py-2 ${fieldErrors.base_price ? "border-red-500" : "border-gray-200"}`}
                  />
                  <FieldError message={fieldErrors.base_price} />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Pricing Type</label>
                  <select
                    value={form.pricing_type}
                    onChange={(e) => setForm({ ...form, pricing_type: e.target.value })}
                    className="w-full border border-gray-200 rounded-lg px-3 py-2"
                  >
                    {PRICING_TYPES.map((pt) => (
                      <option key={pt} value={pt}>{pt}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Benefits (comma-separated)</label>
                <input
                  type="text"
                  value={form.benefits}
                  onChange={(e) => setForm({ ...form, benefits: e.target.value })}
                  placeholder="Dusting, Vacuuming, Mopping"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Inclusions (comma-separated)</label>
                <input
                  type="text"
                  value={form.inclusions}
                  onChange={(e) => setForm({ ...form, inclusions: e.target.value })}
                  placeholder="All living areas, Kitchen counters"
                  className="w-full border border-gray-200 rounded-lg px-3 py-2"
                />
              </div>
              <label className="flex items-center space-x-2 text-xs font-semibold text-gray-700">
                <input
                  type="checkbox"
                  checked={form.is_active}
                  onChange={(e) => setForm({ ...form, is_active: e.target.checked })}
                />
                <span>Active (visible publicly)</span>
              </label>
              <button
                type="submit"
                disabled={saving}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-lg cursor-pointer disabled:opacity-70"
              >
                {saving ? "Saving..." : editingService ? "Update Service" : "Create Service"}
              </button>
            </form>
          </div>
        </div>
      )}

      <AdminDeleteModal
        isOpen={Boolean(deleteTarget)}
        title="Delete Service"
        message="Are you sure you want to delete this service? This action cannot be undone."
        itemLabel={deleteTarget?.label || ""}
        confirmText="Delete Service"
        isDeleting={isDeleting}
        error={deleteError}
        onConfirm={confirmDeleteService}
        onCancel={closeDeleteModal}
      />
    </div>
  );
}
