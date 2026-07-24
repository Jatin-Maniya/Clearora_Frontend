"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";

const ALL_POSTS = [
  {
    id: 1,
    slug: "why-professional-cleaners-get-better-results-than-diy",
    title: "Why Professional Cleaners Get Better Results Than DIY Cleaning",
    excerpt: "Have you ever cleaned your home and felt like it was still dirty even after you finished? You aren't alone. This is a very common experience, and understanding the difference between professional and DIY cleaning can help.",
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=768&h=494&q=80",
    date: "July 10, 2026",
    category: "Cleaning Tips",
  },
  {
    id: 2,
    slug: "improve-indoor-air-quality-summer-deep-clean",
    title: "Improve Your Home's Indoor Air Quality with a Summer Deep Clean",
    excerpt: "Have you noticed the air in your home starting to feel stale or heavy during the summer months? This is often a sign of poor indoor air quality that a thorough summer deep clean can address.",
    image: "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=768&h=494&q=80",
    date: "June 18, 2026",
    category: "Deep Cleaning",
  },
  {
    id: 3,
    slug: "top-10-house-cleaning-gadgets",
    title: "Top 10 House Cleaning Gadgets You Need to Try",
    excerpt: "Home cleaning gadgets help you save time and energy while cleaning particular areas. Some are best for deep cleaning, others are better suited for daily maintenance — here's a curated list.",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=768&h=494&q=80",
    date: "June 5, 2026",
    category: "Cleaning Tips",
  },
  {
    id: 4,
    slug: "hard-water-stains-why-they-happen-and-how-to-clean",
    title: "Hard Water Stains: Why They Happen and How to Clean Them",
    excerpt: "Have you noticed white spots on your dishes, faucets, shower or drinking glass? After you've cleaned these surfaces, do they still look crusty or cloudy? That's hard water residue, and here's how to tackle it.",
    image: "https://images.unsplash.com/photo-1563453392212-326f5e854473?auto=format&fit=crop&w=768&h=494&q=80",
    date: "May 22, 2026",
    category: "Bathroom Cleaning",
  },
  {
    id: 5,
    slug: "how-much-does-house-cleaning-cost",
    title: "How Much Does House Cleaning Cost? What Affects the Price?",
    excerpt: "When most people look into getting their homes professionally cleaned, one of the first questions they have is: how much is this going to cost? Here's a transparent breakdown.",
    image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=768&h=494&q=80",
    date: "May 8, 2026",
    category: "Pricing",
  },
  {
    id: 6,
    slug: "the-real-value-of-a-cleaning-service-gift-card",
    title: "The Real Value of a Cleaning Service Gift Card",
    excerpt: "It can be hard to find the right gift for someone, especially since many of them end up forgotten or barely used. A professional cleaning gift card is a genuinely thoughtful, practical choice.",
    image: "https://images.unsplash.com/photo-1628177142898-93e36e4e3a50?auto=format&fit=crop&w=768&h=494&q=80",
    date: "April 20, 2026",
    category: "Lifestyle",
  },
  {
    id: 7,
    slug: "weekly-biweekly-or-monthly-cleaning-how-often",
    title: "Weekly, Biweekly, or Monthly Cleaning: How Often Should You Schedule?",
    excerpt: "How often does your home need to be cleaned? Many homeowners just aren't sure how often they should be scheduling their home to be cleaned — here's a practical guide.",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=768&h=494&q=80",
    date: "April 5, 2026",
    category: "Guides",
  },
  {
    id: 8,
    slug: "should-tenants-hire-move-out-cleaners",
    title: "Should Tenants Hire Move Out Cleaners Before Leaving?",
    excerpt: "In many cases, tenants don't need to hire professional cleaners before moving out. They're just expected to leave the apartment looking reasonably clean before they hand over the keys.",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=768&h=494&q=80",
    date: "March 22, 2026",
    category: "Moving",
  },
  {
    id: 9,
    slug: "top-10-germiest-places-in-your-home",
    title: "Top 10 Germiest Places in Your Home",
    excerpt: "The germiest places in your home are the ones that are frequently touched, constantly damp, and easy to overlook during regular cleaning. Do you know where they are?",
    image: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=768&h=494&q=80",
    date: "March 10, 2026",
    category: "Health & Hygiene",
  },
];

const POSTS_PER_PAGE = 9;

export default function BlogListingPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(ALL_POSTS.length / POSTS_PER_PAGE);
  const paginatedPosts = ALL_POSTS.slice(
    (currentPage - 1) * POSTS_PER_PAGE,
    currentPage * POSTS_PER_PAGE
  );

  return (
    <div className="bg-white min-h-screen">

      {/* ─── Page Header (no hero image — plain white like UrbanMop) ─── */}
      <section className="pt-12 pb-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="font-display font-black text-4xl sm:text-5xl text-primary-charcoal leading-tight mb-4"
        >
          Mopora Cleaning Blog
        </motion.h1>
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-display font-bold text-2xl sm:text-3xl text-primary-charcoal mb-4"
        >
          House Cleaning Tips &amp; Guides
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.18 }}
          className="text-neutral-gray text-base sm:text-lg max-w-2xl leading-relaxed"
        >
          Find practical home-cleaning advice, simple cleaning routines, and cleaning checklists to help you stay on top of your daily cleaning.
        </motion.p>
      </section>

      {/* ─── Blog Post Grid ─── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-8">
          {paginatedPosts.map((post, idx) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="group"
            >
              {/* Thumbnail — full width, no border radius, linking to article */}
              <Link href={`/blog/${post.slug}`} tabIndex={-1} className="block overflow-hidden mb-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full object-cover group-hover:opacity-90 transition-opacity duration-300"
                  style={{ aspectRatio: "768/494" }}
                />
              </Link>

              {/* Post text area */}
              <div className="space-y-3">
                {/* Title as clickable h2 */}
                <h2 className="font-display font-bold text-lg sm:text-xl leading-snug">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-primary-charcoal hover:text-accent-terracotta transition-colors duration-200"
                  >
                    {post.title}
                  </Link>
                </h2>

                {/* Excerpt */}
                <div className="text-neutral-gray text-sm leading-relaxed line-clamp-3">
                  <p>{post.excerpt}</p>
                </div>

                {/* Read More link */}
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-block text-sm text-accent-terracotta hover:text-primary-charcoal transition-colors duration-200 font-medium"
                  tabIndex={-1}
                >
                  Read More »
                </Link>
              </div>
            </motion.article>
          ))}
        </div>

        {/* ─── Pagination ─── */}
        {totalPages > 1 && (
          <nav className="mt-12 flex items-center justify-center gap-1" aria-label="Pagination">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => {
                  setCurrentPage(page);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                aria-current={currentPage === page ? "page" : undefined}
                className={`w-9 h-9 flex items-center justify-center text-sm font-semibold rounded transition-colors duration-150 cursor-pointer border ${
                  currentPage === page
                    ? "bg-accent-terracotta text-white border-accent-terracotta"
                    : "bg-white text-primary-charcoal border-neutral-gray/30 hover:border-accent-terracotta hover:text-accent-terracotta"
                }`}
              >
                {page}
              </button>
            ))}
          </nav>
        )}
      </section>

    </div>
  );
}
