import { notFound } from "next/navigation";
import { getApiBase, getFallbackNormalizedServices, normalizeDbService } from "@/lib/servicesApi";
import ServicePageClient from "@/components/ServicePageClient";

export const dynamic = "force-dynamic";

async function getServiceBySlug(slug) {
  try {
    const res = await fetch(`${getApiBase()}/services/${encodeURIComponent(slug)}`, {
      cache: "no-store",
    });
    if (res.ok) {
      const json = await res.json();
      if (json?.success && json.data) {
        return normalizeDbService(json.data);
      }
    }
  } catch (err) {
    console.warn("Could not fetch service from API, checking fallback:", err);
  }
  return getFallbackNormalizedServices().find((s) => s.slug === slug) || null;
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const service = await getServiceBySlug(resolvedParams.slug);
  if (!service) {
    return { title: "Service Not Found | Clearora" };
  }
  return {
    title: `${service.title} | Clearora Cleaning Service`,
    description: service.tagline || service.intro,
  };
}

export default async function DynamicServicePage({ params }) {
  const resolvedParams = await params;
  const { slug } = resolvedParams;
  const service = await getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return <ServicePageClient service={service} />;
}
