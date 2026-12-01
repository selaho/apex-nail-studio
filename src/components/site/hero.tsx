"use client";

import type { ReactNode } from "react";
import { Star, Sparkles, DoorOpen, CalendarHeart } from "lucide-react";
import { useBooking } from "@/components/booking/booking-context";
import { useTenant } from "@/components/tenant/tenant-context";
import { bookViaLabel } from "@/lib/booking-providers";

const BADGE_ICONS: Record<string, ReactNode> = {
  "Walk-ins Welcome": <DoorOpen className="size-4" />,
  "VIP Appointments Available": <CalendarHeart className="size-4 text-brass" />,
  "5-Star Rated": <Star className="size-4 fill-brass text-brass" />,
};

export function Hero() {
  const tenant = useTenant();
  const { shop, features } = tenant;
  const { openBooking } = useBooking();
  const primaryCta = bookViaLabel(tenant);

  return (
    <section
      id="top"
      className="relative isolate flex min-h-[100svh] items-end overflow-hidden pb-28 pt-28 sm:items-center sm:pb-20"
    >
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center"
        style={{ backgroundImage: `url(${shop.heroImage})` }}
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-white via-white/90 to-white/35" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#FDF2F8] via-transparent to-white/40" />

      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl animate-rise">
          <p className="mb-3 font-display text-3xl text-offwhite sm:text-4xl">
            {shop.shortName}
          </p>
          <p className="mb-4 text-xs uppercase tracking-[0.35em] text-brass">
            {shop.heroEyebrow}
          </p>
          <h1 className="font-display text-5xl leading-[0.95] text-offwhite sm:text-6xl md:text-7xl">
            {shop.tagline}
          </h1>
          <p className="mt-5 max-w-xl text-base text-offwhite/70 sm:text-lg">
            {shop.subtitle}
          </p>

          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-brass/40 bg-white/80 px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] text-offwhite shadow-sm backdrop-blur">
            <Sparkles className="size-3.5 text-brass" />
            Walk-ins Welcome · VIP Appointments Available
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => openBooking()}
              className="rounded-full bg-brass px-6 py-3 font-medium text-white shadow-sm transition hover:bg-amber"
            >
              {primaryCta}
            </button>
            <a
              href="#services"
              className="rounded-full border border-offwhite/20 bg-white/70 px-6 py-3 font-medium text-offwhite transition hover:border-brass hover:text-brass"
            >
              View Services
            </a>
            <a
              href="#gallery"
              className="text-sm text-offwhite/55 underline-offset-4 transition hover:text-brass hover:underline"
            >
              Nail Art Portfolio
            </a>
            {features.rentals ? (
              <a
                href="#rent-a-chair"
                className="text-sm text-offwhite/55 underline-offset-4 transition hover:text-brass hover:underline"
              >
                Rent a Station
              </a>
            ) : null}
          </div>
          <p className="mt-3 text-xs text-offwhite/50">
            Seamlessly integrates with your existing booking software.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            {shop.badges.map((label) => (
              <Badge
                key={label}
                icon={
                  BADGE_ICONS[label] ?? (
                    <Star className="size-4 fill-brass text-brass" />
                  )
                }
                label={label}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Badge({ icon, label }: { icon: ReactNode; label: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-offwhite/10 bg-white/80 px-3 py-1.5 text-xs text-offwhite/75 shadow-sm backdrop-blur">
      {icon}
      {label}
    </span>
  );
}
