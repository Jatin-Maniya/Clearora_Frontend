"use client";

import PageHero from "@/components/PageHero";
import FAQAccordion from "@/components/FAQAccordion";
import CTASection from "@/components/CTASection";

const FULL_FAQ = [
  {
    q: "What makes us different?",
    a: "With our service, we come with our own equipment and supplies, scheduling flexibility, and are insured and bonded. We provide a variety of different features over other companies and individual cleaners such as: being police and background checked, guaranteed satisfaction, 12-hour-a-day customer service, living wage employer, 98% satisfaction rating, and best post-service support."
  },
  {
    q: "When will my cleaner arrive?",
    a: "Your email confirmation will contain a summary of your booking, including a line that shows the date and time of arrival. This will indicate when you should expect the cleaner. Please note there may be an arrival window, and the cleaning professionals will arrive between these times and then start cleaning."
  },
  {
    q: "What is included in a Regular Cleaning?",
    a: "Do's: Kitchen (clean sink out, countertops, cabinet faces upper and lower, stove top), all exterior surfaces in all rooms, floors mopped and vacuumed, bathroom (complete toilet clean, shower, handles, tub, drain), bedroom shelving, nightstands, bed frames, tidy up bed. Don'ts: All Extras are not included (must be selected for an additional cost). The extra time included in deep cleans allows for more detailed work in the above-mentioned Do's."
  },
  {
    q: "What is included in a Deep Cleaning?",
    a: "Do's: Everything included in a regular clean + baseboards, light switches & door handles, detailed dusting, and an extra hour included for high detail areas. Don'ts: All Extras are not included (must be selected for an additional cost)."
  },
  {
    q: "What is included in a Move-in Move-out Cleaning?",
    a: "When booking a Move Out or Move In clean, you can expect an all-inclusive service. This is our most detailed package which includes the following extras: inside oven, inside fridge, inside cabinets, and inside all windows. This clean is intended to turn the home someone once lived in into its original state and ready for new homeowners."
  },
  {
    q: "What are your COVID-19 safety measures?",
    a: "Our cleaning professionals take the following precautions & measures to fight against the spread of germs and viruses. Our cleaning professionals are taking steps to do their part in keeping everyone healthy. This includes: washing hands regularly, disinfecting equipment between each job, staying home when they are not feeling well, wearing masks from start to finish, and practicing physical distancing in your home, as appropriate."
  },
  {
    q: "What will my cleaner bring to the service?",
    a: "All of our cleaners come fully equipped with their own cleaning equipment and supplies. However, if you would like a particular product or equipment used in your home, you are more than welcome to leave it out for the cleaner. All of our cleaners are advised to disinfect and change all cloths and sponges in between services, and they are to use different cloths for bathrooms, kitchens, and common areas."
  },
  {
    q: "What if I don’t have parking available for the cleaners?",
    a: "Please note that we require parking to be provided for our cleaning professionals. If you live in the city or in an area where parking is difficult, please make sure to either contact us and let us know if we can use a private car parking spot or advise if there is public parking available. Any parking costs incurred will be billed on top of the service. If the parking provided is further than 100 meters from your property then additional charges may apply. Please also note that if no parking is provided and no public parking space can be found (we generally will look for up to 20 minutes) then a cancellation fee will be incurred."
  },
  {
    q: "Do I have to be home during the service?",
    a: "This is entirely up to you – you can be there for the service, let the cleaner in and leave, or even not be there at all. You are more than welcome to provide access to your cleaners by way of a key/lockbox. Please note that in general our cleaners work most efficiently when the house is empty of people and pets."
  },
  {
    q: "How do I contact the office regarding my service?",
    a: "You can contact the office via phone or email. Our office hours are 9am – 9pm. Phone: +1 (800) 555-0199. Email: info@mopora.com."
  },
  {
    q: "What if I am not happy with my service?",
    a: "We appreciate all feedback we get, whether it’s positive or negative. If you are not satisfied with your service, please email our office with details regarding what might have been an issue and include all relevant photos. As part of our 200% satisfaction guarantee, we’ll return to your home to re-clean any missed/unsatisfactory areas within 5 days of the initial service at no extra cost."
  },
  {
    q: "How do I make changes to my booking?",
    a: "You will receive confirmation and reminder emails before your service. At the bottom of these emails will be a link to create and sign in to your account. You can make changes to your service that will be flagged in the office. If these changes don’t affect the cleaner’s schedule, they will go ahead. If your change clashes in the cleaner’s schedule, our friendly office staff will get in contact with you to try and reach a solution that benefits all parties."
  },
  {
    q: "Do you clean basements?",
    a: "We do clean basements, however we only clean finished areas of the basement. Current scope of work excludes unfinished basements."
  },
  {
    q: "Is window cleaning interior and exterior?",
    a: "Unfortunately no, we only complete interior window cleaning, not exterior."
  },
  {
    q: "Do you clean under furniture?",
    a: "We will move and clean under small objects and light furniture. We will also vacuum/mop under heavy furniture (like beds and couches), however we will strictly not move heavy furniture. This is due to the high risk of scratching floors. We are happy if customers would like to move furniture for us, but we will not instruct the cleaning professionals to do so themselves."
  },
  {
    q: "How can I cancel my service?",
    a: "You can cancel your service at any given time, either online or over the phone. Please note: all cancellations must be made 48 hours before the service is to take place. If a cancellation is made within 48 hours, you may incur a fee which covers the cleaner’s loss of wages. Please refer to our Terms & Service for more details."
  },
  {
    q: "Do you work on the weekend?",
    a: "Yes, we are open everyday 9AM – 9PM, though we typically have limited weekend availability due to demand."
  },
  {
    q: "Which cities do you service?",
    a: "We service clients in London, Edinburgh, Bristol, York, and Manchester."
  },
  {
    q: "Does your company do any exterior work?",
    a: "Unfortunately no, we only focus on interior work."
  },
  {
    q: "Do you bring a ladder to the appointment?",
    a: "Our cleaners are equipped with all cleaning solutions, cloths, mops and vacuums. They do not bring a ladder for high areas. A 2 step ladder should be provided by the client should they need high areas cleaned. For safety purposes, our cleaners will only be limited to using a 2 step ladder."
  },
  {
    q: "How do I pay for my service?",
    a: "For all bookings we require a credit/debit card to secure the booking. We will not be able to complete your booking without a card on file. Please rest assured we will not charge your card until after the service is complete."
  }
];

export default function FAQPage() {
  return (
    <div className="relative bg-[#FCFAF7]">
      {/* 1. Page Hero */}
      <PageHero 
        title="Help & Frequently Asked Questions"
        subtitle="Find answers to our most frequently asked questions regarding our services, bookings, and policies."
      />

      {/* 2. FAQ Accordion Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-accent-terracotta bg-accent-terracotta/5 px-3 py-1 rounded-full border border-accent-terracotta/10">
            Mopora FAQ
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-primary-charcoal">
            Detailed Inquiries
          </h2>
          <p className="text-neutral-gray text-sm sm:text-base">
            Everything you need to know about our cleaning processes, teams, scheduling, and payment methods.
          </p>
        </div>

        <FAQAccordion items={FULL_FAQ} />
      </section>

      {/* 3. CTA Section */}
      <CTASection 
        title="Still Have Questions?"
        description="Our friendly client success coordinators are always here to help. Reach out to discuss custom lists or special requests."
        buttonText="Get In Touch"
        buttonLink="/contact"
      />
    </div>
  );
}

