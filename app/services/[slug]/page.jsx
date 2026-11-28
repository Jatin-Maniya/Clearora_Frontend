import { notFound } from "next/navigation";
import { SERVICES } from "@/data/services";
import ServicePageClient from "@/components/ServicePageClient";

export function generateStaticParams() {
  return SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const service = SERVICES.find((s) => s.slug === resolvedParams.slug);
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
  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  return <ServicePageClient service={service} />;
}
