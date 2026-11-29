"use client";

import Link from "next/link";
import { ChevronRight, Home, Layers, RefreshCw, Sparkles, Briefcase, Key, Heart, Repeat } from "lucide-react";

const IconMap = {
  Home,
  Layers,
  RefreshCw,
  Sparkles,
  Briefcase,
  Key,
  Heart,
  Repeat
};

export default function ServiceCard({ slug, title, tagline, image, icon, popular }) {
  const IconComponent = IconMap[icon] || Sparkles;

  return (
    <div className="bg-white rounded-2xl p-6 border border-accent-teal/5 shadow-md hover:shadow-xl transition-all duration-300 group flex flex-col justify-between">
      <div>
        <div className="relative rounded-xl overflow-hidden aspect-[16/10] mb-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img 
            src={image} 
            alt={`${title} showcase illustration`}
            className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
          />
          {popular && (
            <div className="absolute top-3 left-3 bg-primary-navy text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded">
              Popular
            </div>
          )}
        </div>
        
        <h3 className="font-display font-bold text-xl text-primary-navy mb-3 group-hover:text-accent-teal transition-colors flex items-center space-x-2">
          <IconComponent className="w-5 h-5 text-accent-teal flex-shrink-0" />
          <span>{title}</span>
        </h3>
        
        <p className="text-neutral-gray text-sm leading-relaxed mb-6">
          {tagline}
        </p>
      </div>

      <div className="flex items-center justify-between mt-auto pt-4 border-t border-neutral-gray/5">
        <Link 
          href={`/services/${slug}`}
          className="inline-flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider text-accent-teal hover:text-accent-teal-light transition-colors group/link"
        >
          <span>View Details</span>
          <ChevronRight className="w-3.5 h-3.5 transform group-hover/link:translate-x-1 transition-transform" />
        </Link>
        
        <Link 
          href={`/book-now/form?service=${encodeURIComponent(slug)}`}
          className="text-xs font-semibold text-neutral-gray hover:text-primary-navy transition-colors"
        >
          Book Now
        </Link>
      </div>
    </div>
  );
}
