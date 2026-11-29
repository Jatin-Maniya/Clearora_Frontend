import { SERVICES as FALLBACK_SERVICES } from "@/data/services";

const DEFAULT_IMAGES = [
  "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&q=80&w=800",
  "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800",
];

export function getApiBase() {
  if (process.env.NEXT_PUBLIC_API_URL) return process.env.NEXT_PUBLIC_API_URL;
  if (typeof window !== "undefined") {
    return `http://${window.location.hostname}:5000/api`;
  }
  return "http://localhost:5000/api";
}

export function findLocalServiceMeta(service) {
  const slug = service?.slug || "";
  const lowerName = (service?.name || service?.title || "").toLowerCase();
  return (
    FALLBACK_SERVICES.find((s) => s.slug === slug) ||
    FALLBACK_SERVICES.find((s) => s.title.toLowerCase() === lowerName) ||
    FALLBACK_SERVICES.find((s) => {
      if (lowerName.includes("regular")) return s.slug === "regular-home-cleaning";
      if (lowerName.includes("deep")) return s.slug === "deep-cleaning";
      if (lowerName.includes("move-in") || lowerName.includes("move in")) return s.slug === "move-in-cleaning";
      if (lowerName.includes("move-out") || lowerName.includes("move out") || lowerName.includes("move")) return s.slug === "move-out-cleaning";
      if (lowerName.includes("commercial") || lowerName.includes("office")) return s.slug === "commercial-office-cleaning";
      if (lowerName.includes("recurring")) return s.slug === "recurring-cleaning";
      return false;
    }) ||
    null
  );
}

export function normalizeDbService(dbService, index = 0) {
  const meta = findLocalServiceMeta(dbService);
  const inclusions =
    Array.isArray(dbService.inclusions) && dbService.inclusions.length > 0
      ? dbService.inclusions
      : meta?.included || [];
  const benefits = Array.isArray(dbService.benefits) ? dbService.benefits : [];

  return {
    id: dbService.id,
    name: dbService.name,
    title: dbService.name,
    slug: dbService.slug,
    description: dbService.description,
    tagline: dbService.description,
    intro: dbService.description,
    benefits,
    inclusions,
    included: inclusions,
    base_price: dbService.base_price,
    pricing_type: dbService.pricing_type,
    is_active: dbService.is_active ?? true,
    icon: meta?.icon || "Sparkles",
    popular: meta?.popular ?? index === 0,
    image: meta?.image || DEFAULT_IMAGES[index % DEFAULT_IMAGES.length],
    bodyParagraphs: meta?.bodyParagraphs || [dbService.description],
    ctaText: meta?.ctaText || `Book ${dbService.name}`,
  };
}

export function getFallbackNormalizedServices() {
  return FALLBACK_SERVICES.map((s, idx) =>
    normalizeDbService(
      {
        ...s,
        name: s.title,
        description: s.tagline,
        inclusions: s.included,
        benefits: [],
        base_price: 120,
        pricing_type: "starting_price",
      },
      idx
    )
  );
}

export function formatPricingDisplay(service) {
  const price = service?.base_price;
  switch (service?.pricing_type) {
    case "hourly":
      return price ? `£${price} / hour` : "Hourly rate";
    case "starting_price":
      return price ? `Starting from £${price}` : "Starting price";
    case "quote_required":
      return price ? `From £${price} / customized` : "Quote required";
    case "custom":
      return "Custom quote";
    default:
      return price ? `From £${price}` : "Custom quote";
  }
}

let cachedPromise = null;
let cachedServices = null;
let lastFetchedAt = 0;
const CACHE_TTL_MS = 10000;

export function clearServicesCache() {
  cachedServices = null;
  cachedPromise = null;
  lastFetchedAt = 0;
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("clearora_services_updated"));
  }
}

export async function fetchActiveServices({ force = false } = {}) {
  const isFresh = cachedServices && Date.now() - lastFetchedAt < CACHE_TTL_MS;
  if (!force && isFresh && typeof window !== "undefined") return cachedServices;
  if (!force && cachedPromise && typeof window !== "undefined") return cachedPromise;

  const promise = fetch(`${getApiBase()}/services`, { cache: "no-store" })
    .then(async (res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    })
    .then((json) => {
      if (json?.success && Array.isArray(json.data)) {
        const normalized = json.data.map((s, idx) => normalizeDbService(s, idx));
        if (typeof window !== "undefined") {
          cachedServices = normalized;
          lastFetchedAt = Date.now();
        }
        return normalized;
      }
      return [];
    })
    .finally(() => {
      if (typeof window !== "undefined") {
        cachedPromise = null;
      }
    });

  if (typeof window !== "undefined") {
    cachedPromise = promise;
  }
  return promise;
}
