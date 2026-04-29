"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Crown, Globe2, Sparkles, Ship, Plane, CalendarDays } from "lucide-react";

const inquiryEmail = "membership@eliteglobalaccess.com";

const experiences = [
  {
    title: "Private Travel",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80",
  },
  {
    title: "Yachts & Villas",
    image: "https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?auto=format&fit=crop&w=1600&q=80",
  },
  {
    title: "Events & Access",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1600&q=80",
  },
  {
    title: "Wellness Retreats",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1600&q=80",
  },
];

const journeys = [
  {
    title: "Italy: Rome, Tuscany & Amalfi",
    text: "Private guides, vineyard access, coastal transfers, reservations, and five-star stays.",
    image: "https://images.unsplash.com/photo-1534445867742-43195f401b6c?auto=format&fit=crop&w=1600&q=80",
  },
  {
    title: "St. Barths Villa + Yacht Escape",
    text: "A curated island itinerary with villa sourcing, beach clubs, yacht days, and concierge support.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80",
  },
  {
    title: "Safari + Cape Town",
    text: "Luxury lodges, private game drives, wine country, helicopter transfers, and seamless logistics.",
    image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1600&q=80",
  },
];

const membership = [
  {
    name: "Signature",
    description: "Curated luxury travel planning for refined, high-touch personal journeys.",
  },
  {
    name: "Elite",
    description: "Elevated global planning with priority access, complex logistics, and in-travel support.",
  },
  {
    name: "Bespoke",
    description: "Private lifestyle management for members requiring ongoing access, discretion, and execution.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-black">
      <header className="fixed left-0 top-0 z-50 flex w-full items-center justify-between bg-white/80 px-6 py-5 shadow-sm backdrop-blur md:px-12">
        <a href="#home" className="flex items-center gap-3">
          <Image src="/logo.jpg" alt="Elite Global Access" width={44} height={44} className="rounded-sm" priority />
          <span className="text-base font-semibold tracking-wide md:text-lg">Elite Global Access</span>
        </a>
        <nav className="hidden items-center gap-7 text-sm tracking-wide md:flex">
          <a href="#experiences">Experiences</a>
          <a href="#journeys">Journeys</a>
          <a href="#membership">Membership</a>
          <a href="#apply">Apply</a>
        </nav>
        <Button asChild>
          <a href="#apply">Apply</a>
        </Button>
      </header>

      <section id="home" className="relative flex min-h-screen items-center justify-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=2200&q=80"
          alt="Luxury mountain destination"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative z-10 mx-auto max-w-5xl px-6 text-center text-white">
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-5 text-xs uppercase tracking-[0.35em] text-white/80">
            Private Membership — By Application or Referral Only
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mb-7 font-serif text-5xl leading-tight md:text-7xl">
            Access the World Differently
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mx-auto mb-10 max-w-3xl text-lg leading-relaxed text-neutral-200 md:text-xl">
            A private luxury travel and lifestyle concierge delivering bespoke itineraries, insider access, and seamless global experiences for a select clientele.
          </motion.p>
          <Button asChild size="lg" className="bg-white text-black hover:bg-neutral-200">
            <a href="#apply">Request Membership</a>
          </Button>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-24 text-center">
        <h2 className="mb-6 font-serif text-4xl md:text-5xl">A Global Concierge for a Select Few</h2>
        <p className="mx-auto max-w-3xl text-lg leading-relaxed text-neutral-600">
          Elite Global Access operates at the intersection of luxury travel, lifestyle, and access. We curate experiences unavailable to the general public — from private villas and yachts to impossible reservations, exclusive events, wellness retreats, and behind-the-scenes access worldwide.
        </p>
      </section>

      <section id="experiences" className="bg-neutral-100 px-6 py-24">
        <div className="mx-auto mb-12 max-w-5xl text-center">
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-red-500">What We Curate</p>
          <h2 className="font-serif text-4xl md:text-5xl">Private Access. Exceptional Taste.</h2>
        </div>
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-4">
          {experiences.map((item) => (
            <div key={item.title} className="group relative h-72 overflow-hidden rounded-2xl bg-neutral-300 shadow-lg">
              <Image src={item.image} alt={item.title} fill className="object-cover transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/35" />
              <div className="absolute bottom-0 p-6 text-white">
                <h3 className="font-serif text-2xl">{item.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-24">
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
          {[
            { icon: Plane, title: "Bespoke Itineraries", text: "Multi-destination planning, preferred hotels, private transfers, air, dining, and immersive experiences." },
            { icon: Crown, title: "Priority Access", text: "Private guides, exclusive reservations, hard-to-access events, and trusted global relationships." },
            { icon: CalendarDays, title: "Seamless Execution", text: "Pre-trip planning, real-time coordination, and detail management before and during travel." },
          ].map((service) => (
            <Card key={service.title} className="border-neutral-200 shadow-sm">
              <CardContent className="p-8">
                <service.icon className="mb-6 h-9 w-9 text-red-500" />
                <h3 className="mb-4 font-serif text-2xl">{service.title}</h3>
                <p className="leading-relaxed text-neutral-600">{service.text}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section id="membership" className="bg-black px-6 py-24 text-white">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-red-400">Membership</p>
          <h2 className="mb-6 font-serif text-4xl md:text-5xl">By Application or Referral Only</h2>
          <p className="text-neutral-300">
            We work with a limited number of clients annually. Access is granted selectively, and every engagement is tailored to the member’s travel style, lifestyle needs, and desired level of service.
          </p>
        </div>
        <div className="mx-auto grid max-w-5xl gap-7 md:grid-cols-3">
          {membership.map((tier) => (
            <Card key={tier.name} className="border-white/10 bg-white text-black shadow-xl">
              <CardContent className="p-8 text-center">
                <h3 className="mb-4 font-serif text-3xl">{tier.name}</h3>
                <p className="mb-8 leading-relaxed text-neutral-600">{tier.description}</p>
                <Button asChild className="w-full">
                  <a href="#apply">Apply</a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section id="journeys" className="px-6 py-24">
        <div className="mx-auto mb-12 max-w-4xl text-center">
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-red-500">Sample Journeys</p>
          <h2 className="font-serif text-4xl md:text-5xl">Designed Around How You Want to Feel</h2>
        </div>
        <div className="mx-auto grid max-w-6xl gap-7 md:grid-cols-3">
          {journeys.map((trip) => (
            <Card key={trip.title} className="overflow-hidden border-neutral-200 shadow-lg">
              <div className="relative h-64">
                <Image src={trip.image} alt={trip.title} fill className="object-cover" />
              </div>
              <CardContent className="p-7">
                <h3 className="mb-3 font-serif text-2xl">{trip.title}</h3>
                <p className="leading-relaxed text-neutral-600">{trip.text}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-neutral-100 px-6 py-24">
        <div className="mx-auto max-w-5xl text-center">
          <Sparkles className="mx-auto mb-6 h-9 w-9 text-red-500" />
          <h2 className="mb-6 font-serif text-4xl md:text-5xl">The White Glove Process</h2>
          <div className="mt-12 grid gap-5 md:grid-cols-4">
            {["Discovery", "Design", "Access", "Execution"].map((step, index) => (
              <div key={step} className="rounded-2xl bg-white p-7 shadow-sm">
                <p className="mb-3 text-sm text-red-500">0{index + 1}</p>
                <h3 className="font-serif text-2xl">{step}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="apply" className="bg-neutral-950 px-6 py-24 text-white">
        <div className="mx-auto max-w-3xl text-center">
          <Globe2 className="mx-auto mb-6 h-9 w-9 text-red-400" />
          <h2 className="mb-5 font-serif text-4xl md:text-5xl">Request Membership</h2>
          <p className="mb-10 text-neutral-400">Applications are reviewed privately. Referral inquiries are prioritized.</p>

          <div className="grid gap-4 text-left">
            <input placeholder="Full Name" className="rounded-lg border border-white/10 bg-white p-4 text-black" />
            <input placeholder="Email" className="rounded-lg border border-white/10 bg-white p-4 text-black" />
            <input placeholder="Phone" className="rounded-lg border border-white/10 bg-white p-4 text-black" />
            <input placeholder="Preferred Destinations" className="rounded-lg border border-white/10 bg-white p-4 text-black" />
            <input placeholder="Estimated Annual Travel Spend" className="rounded-lg border border-white/10 bg-white p-4 text-black" />
            <textarea placeholder="Tell us about your travel style" className="h-32 rounded-lg border border-white/10 bg-white p-4 text-black" />
          </div>

          <Button asChild size="lg" className="mt-7 bg-white text-black hover:bg-neutral-200">
            <a href={`mailto:${inquiryEmail}?subject=Elite Global Access Membership Inquiry`}>Submit Application</a>
          </Button>
          <p className="mt-5 text-sm text-neutral-500">Email-only inquiry path: {inquiryEmail}</p>
        </div>
      </section>

      <footer className="bg-black px-6 py-10 text-center text-sm text-neutral-500">
        © 2026 Elite Global Access — Private Luxury Travel & Lifestyle Concierge
      </footer>
    </main>
  );
}
