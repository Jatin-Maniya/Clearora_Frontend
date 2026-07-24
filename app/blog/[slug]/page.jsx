import Link from "next/link";

// Full blog post content data — one entry per post
const BLOG_POSTS_DATA = {
  "why-professional-cleaners-get-better-results-than-diy": {
    title: "Why Professional Cleaners Get Better Results Than DIY Cleaning",
    date: "July 10, 2026",
    category: "Cleaning Tips",
    tags: ["Cleaning Services", "Cleaning Tips", "DIY Cleaning", "House Cleaning", "Professional Cleaners", "Residential Cleaning"],
    heroImage: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1200&h=600&q=80",
    intro: [
      "Have you ever cleaned your home and felt like it was still dirty even after you finished? You aren't alone. This is a very common feeling after DIY cleaning. Part of this is that people tend to focus on the visible mess they see and not the hidden buildup underneath.",
      "Professional cleaners tend to get better results because they use systems, products, tools, and their years of experience. Let's take a closer look at what the professionals do differently and what homeowners can learn from their examples.",
    ],
    sections: [
      {
        heading: "Professional Cleaners Follow a System",
        paragraphs: [
          "Professionals work in steps instead of moving from mess to mess seemingly at random, which can be easy to do during a DIY clean. They use a clear system that keeps the process organized and ensures that nothing is left behind.",
          "They start at the top and work downwards toward the bottom before finishing up by cleaning the floors, as this allows them to avoid repeated work. For example, if they started by vacuuming the floors and then dusted the blinds afterwards, they would have to vacuum a second time.",
          "Following a routine makes cleaning faster and more productive, especially if it has been optimized to make sure the secondary effects of cleaning one area don't lead to re-cleaning the same area.",
        ],
        image: null,
      },
      {
        heading: "They Pay Attention to Missed Details",
        paragraphs: [
          "Through their years of experience, professional cleaners know which areas to target for visible and hidden fingerprints, dust, hair, and grime. Some of these can be easily overlooked, like light switches, baseboards, corners, vents, door handles, and cabinet fronts.",
          "In the kitchen, for example, most people can tell when the backsplash behind their stove is dirty and needs to be cleaned. However, if there's a gap between the stove and the wall, many people might overlook the hard-to-see area on the backsplash and only clean the visible area.",
          "By paying attention to small details, you'll make the whole home feel cleaner. Detailed cleaning will naturally lead to better results and cleaner homes.",
        ],
        image: "https://images.unsplash.com/photo-1563453392212-326f5e854473?auto=format&fit=crop&w=1140&h=510&q=80",
        imageAlt: "Professional cleaner scrubbing a surface with attention to detail",
      },
      {
        heading: "Use the Right Products for Each Surface",
        paragraphs: [
          "Another part of their experience is knowing which cleaning product to use in particular places around a home. Different surfaces need different cleaners, and using the wrong product on a surface can lead to residue, streaks, dull spots, and even damage.",
          "Glass should be cleaned with streak-free products, stainless steel needs a cleaner that's non-abrasive, counters need surface-safe products, and the wrong wood or floor cleaner can leave residue or damage the finish.",
          "Professional cleaning services don't get led astray by internet cleaning 'tips' that don't work. They know which product to use for each job, protecting your surfaces while achieving the deepest possible clean.",
        ],
        image: null,
      },
      {
        heading: "Professional Cleaning Services Have High Standards",
        paragraphs: [
          "Professional cleaners adhere to higher standards because they're expected to complete the job properly the first time. They arrive on time with the proper tools, products, equipment, and supplies to get everything cleaned quickly and efficiently.",
          "They've been trained to optimize their time by focusing on the most important areas. They aren't satisfied with their work unless everything looks completely clean, consistent, and professional.",
          "Hiring professional cleaning services allows people to skip the hard work while being assured that they're receiving the high-quality clean their home needs.",
        ],
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1140&h=510&q=80",
        imageAlt: "Professional cleaner working in a bright, clean home",
      },
    ],
    closing: {
      heading: "The Value of Hiring a Professional Cleaning Service",
      paragraphs: [
        "The job of a professional cleaner involves doing a whole lot more than just cleaning up visible messes. Much like a doctor would treat an underlying medical condition instead of just the symptoms, professional cleaners remove the buildup as well as what's visible.",
        "They provide the highest quality clean possible within a given timeframe by following a system, paying attention to details, using the right cleaning products, and holding themselves to the highest standards.",
      ],
      cta: {
        heading: "Ready to Let the Professionals Handle It?",
        text: "Let the professional cleaners take care of it! Mopora takes the work out of keeping your home clean. With professional tools, proven cleaning methods, and attention to detail, our cleaners make it easier to enjoy home by keeping it consistently clean.",
        linkText: "Book a Cleaning Service",
        linkHref: "/book-now",
      },
    },
  },
  "improve-indoor-air-quality-summer-deep-clean": {
    title: "Improve Your Home's Indoor Air Quality with a Summer Deep Clean",
    date: "June 18, 2026",
    category: "Deep Cleaning",
    tags: ["Deep Cleaning", "Indoor Air Quality", "Seasonal Cleaning", "Summer Cleaning", "House Cleaning"],
    heroImage: "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=1200&h=600&q=80",
    intro: [
      "Have you noticed the air in your home starting to feel stale or heavy during the summer months? This is often a sign of poor indoor air quality — and it's more common than you might think.",
      "A summer deep clean is one of the most effective ways to remove the hidden pollutants, allergens, and odours that have been building up since winter. Here's what you need to know.",
    ],
    sections: [
      {
        heading: "What Causes Poor Indoor Air Quality?",
        paragraphs: [
          "Indoor pollutants have a variety of causes and can end up in your home's air in several ways. Some enter from outside through people, pets, and entryways, then settle throughout the home.",
          "Sometimes they can originate from inside the home, too. Cooking a meal, showers, laundry, cleaning products, or even lighting a candle can produce odours and particles.",
          "Volatile organic compounds (VOCs) from household products, furniture, paint, and flooring can also reduce your home's air quality. Poor ventilation is often to blame, as these pollutants will linger inside.",
        ],
        image: null,
      },
      {
        heading: "Target These Areas in a Summer Deep Clean",
        paragraphs: [
          "Start by cleaning and replacing air filters in HVAC systems, fans, and air purifiers. Clogged filters reduce airflow and recirculate dust and allergens throughout the home.",
          "Wash all window coverings, curtains, and blinds — these trap incredible amounts of dust and pet dander over the cooler months. Vacuum mattresses, couches, and upholstered furniture thoroughly.",
          "Clean out vents, exhaust fans in kitchens and bathrooms, and behind large appliances like the fridge and dryer. These hidden areas contribute significantly to poor air circulation.",
        ],
        image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1140&h=510&q=80",
        imageAlt: "Bright airy living room with open windows and fresh air",
      },
      {
        heading: "How a Professional Deep Clean Helps",
        paragraphs: [
          "A professional deep cleaning team will systematically address all the areas that contribute to indoor air quality — not just the visible ones. They use professional-grade equipment and eco-safe cleaning solutions that won't introduce new chemicals into your home's air.",
          "Regular professional cleaning has been shown to significantly reduce dust mite populations, mould spores, and airborne allergens — making a noticeable difference for allergy and asthma sufferers.",
        ],
        image: null,
      },
    ],
    closing: {
      heading: "Breathe Easier This Summer",
      paragraphs: [
        "Your home's air quality directly impacts your health, comfort, and sleep. A summer deep clean doesn't just make your home look cleaner — it helps it feel and breathe better.",
        "The benefits of a professional deep clean extend far beyond surface appearance. From reducing allergens to eliminating odours, the investment pays off in daily comfort.",
      ],
      cta: {
        heading: "Book Your Summer Deep Clean Today",
        text: "Mopora's professional deep cleaning teams are trained to target the hidden areas that impact your home's air quality. Book your deep clean appointment and start breathing easier.",
        linkText: "Get a Free Deep Clean Estimate",
        linkHref: "/services/deep-cleaning",
      },
    },
  },
  "top-10-house-cleaning-gadgets": {
    title: "Top 10 House Cleaning Gadgets You Need to Try",
    date: "June 5, 2026",
    category: "Cleaning Tips",
    tags: ["Cleaning Gadgets", "Cleaning Tools", "House Cleaning", "DIY Cleaning"],
    heroImage: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&h=600&q=80",
    intro: [
      "Home cleaning gadgets help you save time and energy while cleaning particular areas. Some are best for deep cleaning, others are better suited for daily maintenance.",
      "Whether you're looking for a way to speed up your routine or tackle a stubborn mess, there's a gadget that can help. Here are 10 of the best home cleaning tools on the market.",
    ],
    sections: [
      {
        heading: "1. Robotic Vacuum Cleaner",
        paragraphs: [
          "A robotic vacuum is one of the best investments you can make for daily floor maintenance. Modern models can map your home, avoid obstacles, and return to their charging dock automatically.",
          "They work best as a supplement to weekly vacuuming rather than a replacement — but for keeping fur and dust from accumulating between sessions, they're unbeatable.",
        ],
        image: null,
      },
      {
        heading: "2. Steam Mop",
        paragraphs: [
          "Steam mops use high-temperature steam to sanitize hard floors without chemicals. They're especially effective on tile grout and sealed hardwood, and they kill up to 99.9% of bacteria on contact.",
          "Look for models with adjustable steam settings for different floor types, and a swivel head for easy manoeuvrability around furniture.",
        ],
        image: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&w=1140&h=510&q=80",
        imageAlt: "Steam mop cleaning a kitchen floor",
      },
      {
        heading: "3. Electric Spin Scrubber",
        paragraphs: [
          "Electric spin scrubbers take the elbow grease out of cleaning tile, grout, tubs, and sinks. They come with interchangeable heads for different surfaces and angles.",
          "They're especially helpful for anyone with joint pain or limited mobility who still wants a deep clean in the bathroom.",
        ],
        image: null,
      },
      {
        heading: "4. Microfibre Duster with Extension Rod",
        paragraphs: [
          "A quality microfibre duster with an extendable handle can reach ceiling fans, high shelves, and crown mouldings without a ladder. Microfibre attracts and holds dust rather than scattering it.",
          "Look for washable and reusable heads to avoid wasting disposables.",
        ],
        image: null,
      },
    ],
    closing: {
      heading: "The Right Tools Make All the Difference",
      paragraphs: [
        "Investing in the right cleaning gadgets can cut your cleaning time in half and produce noticeably better results. But even the best tools can't replace the trained eye and systematic approach of a professional cleaner.",
        "For deep cleans, seasonal resets, and special occasions, a professional cleaning service will always outperform any gadget — no matter how high-tech.",
      ],
      cta: {
        heading: "Want Professional Results Without the Work?",
        text: "Mopora's professional cleaning team brings the best tools and proven techniques to every clean. Book your first appointment and see the difference.",
        linkText: "Request a Free Quote",
        linkHref: "/book-now",
      },
    },
  },
};

// Fallback for posts without full content yet
function generateFallbackPost(slug) {
  const titleMap = {
    "hard-water-stains-why-they-happen-and-how-to-clean": "Hard Water Stains: Why They Happen and How to Clean Them",
    "how-much-does-house-cleaning-cost": "How Much Does House Cleaning Cost? What Affects the Price?",
    "the-real-value-of-a-cleaning-service-gift-card": "The Real Value of a Cleaning Service Gift Card",
    "weekly-biweekly-or-monthly-cleaning-how-often": "Weekly, Biweekly, or Monthly Cleaning: How Often Should You Schedule?",
    "should-tenants-hire-move-out-cleaners": "Should Tenants Hire Move Out Cleaners Before Leaving?",
    "top-10-germiest-places-in-your-home": "Top 10 Germiest Places in Your Home",
  };
  return {
    title: titleMap[slug] || "Mopora Cleaning Blog",
    date: "2026",
    category: "Cleaning Tips",
    tags: ["House Cleaning", "Cleaning Tips", "Mopora"],
    heroImage: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1200&h=600&q=80",
    intro: [
      "Our professional cleaning experts share practical advice, guides, and checklists to help you maintain a clean, healthy home.",
      "This article is part of the Mopora Cleaning Blog — your trusted resource for home cleaning tips and professional cleaning insights.",
    ],
    sections: [],
    closing: {
      heading: "Need a Professional Clean?",
      paragraphs: [
        "Whether you're looking for a one-time deep clean or regular maintenance, Mopora's professional team has you covered.",
      ],
      cta: {
        heading: "Ready to Book?",
        text: "Get a free estimate for your next professional clean. No contracts, no hassle — just a spotless home.",
        linkText: "Request a Free Estimate",
        linkHref: "/book-now",
      },
    },
  };
}

export async function generateStaticParams() {
  const slugs = [
    "why-professional-cleaners-get-better-results-than-diy",
    "improve-indoor-air-quality-summer-deep-clean",
    "top-10-house-cleaning-gadgets",
    "hard-water-stains-why-they-happen-and-how-to-clean",
    "how-much-does-house-cleaning-cost",
    "the-real-value-of-a-cleaning-service-gift-card",
    "weekly-biweekly-or-monthly-cleaning-how-often",
    "should-tenants-hire-move-out-cleaners",
    "top-10-germiest-places-in-your-home",
  ];
  return slugs.map((slug) => ({ slug }));
}

export default function BlogPostPage({ params }) {
  const { slug } = params;
  const post = BLOG_POSTS_DATA[slug] || generateFallbackPost(slug);

  return (
    <div className="bg-white min-h-screen">
      <main className="max-w-[820px] mx-auto px-4 sm:px-6 py-10 sm:py-14">

        {/* ─── Breadcrumb ─── */}
        <nav className="text-xs text-neutral-gray mb-6 flex items-center gap-1.5">
          <Link href="/" className="hover:text-accent-terracotta transition-colors">Home</Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-accent-terracotta transition-colors">Blog</Link>
          <span>/</span>
          <span className="text-primary-charcoal line-clamp-1">{post.title}</span>
        </nav>

        {/* ─── Post Title ─── */}
        <h1 className="font-display font-black text-3xl sm:text-4xl text-primary-charcoal leading-tight mb-5">
          {post.title}
        </h1>

        {/* ─── Meta: category + date ─── */}
        <div className="flex items-center gap-4 text-sm text-neutral-gray mb-8 pb-6 border-b border-neutral-gray/15">
          <span className="bg-accent-terracotta/10 text-accent-terracotta text-xs font-semibold px-3 py-1 rounded-full">
            {post.category}
          </span>
          <span>{post.date}</span>
        </div>

        {/* ─── Hero Image ─── */}
        <div className="mb-8">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={post.heroImage}
            alt={post.title}
            className="w-full object-cover"
            style={{ aspectRatio: "1200/600" }}
          />
        </div>

        {/* ─── Intro Paragraphs ─── */}
        <div className="mb-8 space-y-4">
          {post.intro.map((para, i) => (
            <p key={i} className="text-primary-charcoal text-base leading-relaxed">
              {para}
            </p>
          ))}
        </div>

        {/* ─── Body Sections ─── */}
        {post.sections.map((section, idx) => (
          <div key={idx} className="mb-8">
            <h2 className="font-display font-bold text-xl sm:text-2xl text-primary-charcoal mb-4 leading-snug">
              {section.heading}
            </h2>
            <div className="space-y-4 mb-5">
              {section.paragraphs.map((para, pIdx) => (
                <p key={pIdx} className="text-primary-charcoal text-base leading-relaxed">
                  {para}
                </p>
              ))}
            </div>
            {section.image && (
              <div className="my-6">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={section.image}
                  alt={section.imageAlt || section.heading}
                  className="w-full object-cover"
                  style={{ aspectRatio: "1140/510" }}
                />
              </div>
            )}
          </div>
        ))}

        {/* ─── Closing Section ─── */}
        {post.closing && (
          <>
            <div className="mb-8">
              <h3 className="font-display font-bold text-xl sm:text-2xl text-primary-charcoal mb-4">
                {post.closing.heading}
              </h3>
              <div className="space-y-4">
                {post.closing.paragraphs.map((para, i) => (
                  <p key={i} className="text-primary-charcoal text-base leading-relaxed">
                    {para}
                  </p>
                ))}
              </div>
            </div>

            {/* CTA Block */}
            {post.closing.cta && (
              <div className="mb-8">
                <h3 className="font-display font-bold text-xl sm:text-2xl text-primary-charcoal mb-4">
                  {post.closing.cta.heading}
                </h3>
                <p className="text-primary-charcoal text-base leading-relaxed mb-4">
                  {post.closing.cta.text}
                </p>
                <Link
                  href={post.closing.cta.linkHref}
                  className="text-accent-terracotta hover:underline font-medium"
                >
                  {post.closing.cta.linkText}
                </Link>
              </div>
            )}
          </>
        )}

        {/* ─── Tags ─── */}
        {post.tags && post.tags.length > 0 && (
          <div className="pt-6 border-t border-neutral-gray/15">
            <span className="text-sm text-neutral-gray">
              Tagged{" "}
              {post.tags.map((tag, i) => (
                <span key={i}>
                  <Link href="/blog" className="text-accent-terracotta hover:underline">
                    {tag}
                  </Link>
                  {i < post.tags.length - 1 && (
                    <span className="text-neutral-gray">, </span>
                  )}
                </span>
              ))}
            </span>
          </div>
        )}

        {/* ─── Back to Blog ─── */}
        <div className="pt-8 mt-8 border-t border-neutral-gray/10">
          <Link
            href="/blog"
            className="text-sm text-neutral-gray hover:text-accent-terracotta transition-colors"
          >
            ← Back to Blog
          </Link>
        </div>

      </main>
    </div>
  );
}
