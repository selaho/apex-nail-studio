import type { TenantBrand } from "@/lib/tenant-types";

const HERO =
  "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=2000&q=80";
const ART1 =
  "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=1200&q=80";
const ART2 =
  "https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=1200&q=80";
const ART3 =
  "https://images.unsplash.com/photo-1607779097040-26e80aa78e5e?auto=format&fit=crop&w=1200&q=80";
const ART4 =
  "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=1200&q=80";
const SALON =
  "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1200&q=80";
const GEL =
  "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1200&q=80";
const EXT =
  "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=1200&q=80";

export const apexTenant: TenantBrand = {
  id: "apex",
  shop: {
    name: "Apex Nail Studio",
    shortName: "Apex Nails",
    tagline: "Artistry at Your Fingertips.",
    subtitle:
      "Premium nail care, custom art, and gel extensions — book in under a minute. Walk-ins welcome; VIP appointments always available.",
    phone: "(404) 555-0199",
    phoneHref: "tel:+14045550199",
    smsHref: "sms:+14045550199",
    email: "book@apexnailstudio.com",
    address: "3200 Peachtree Rd, Atlanta, GA 30305",
    mapsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=3200+Peachtree+Rd,+Atlanta,+GA+30305",
    mapsEmbed:
      "https://maps.google.com/maps?q=Buckhead,+Atlanta,+GA+30305&t=&z=14&ie=UTF8&iwloc=&output=embed",
    rating: 4.9,
    reviewCount: 214,
    instagram: "@apexnailstudio",
    locationLabel: "Buckhead · Atlanta",
    heroImage: HERO,
    heroEyebrow: "Atlanta · Nail Art & Luxury Care",
    badges: [
      "Walk-ins Welcome",
      "VIP Appointments Available",
      "5-Star Rated",
    ],
  },
  theme: {
    charcoal: "#FDF8F9",
    surface: "#FFFFFF",
    mutedBarber: "#FDF2F8",
    brass: "#D4AF37",
    amber: "#C9A227",
    offwhite: "#1F2937",
  },
  features: { braiding: false, rentals: true },
  partner: {
    name: "COTGI",
    tagline: "Check. Fix. Grow.",
    url: "https://www.cotgi.com/",
    blurb:
      "Reference nail salon prototype for COTGI — gallery-first booking and station rentals ready to brand for any nail studio lead.",
  },
  hours: [
    { day: "Monday", open: "10:00 AM", close: "7:00 PM" },
    { day: "Tuesday", open: "10:00 AM", close: "7:00 PM" },
    { day: "Wednesday", open: "10:00 AM", close: "7:00 PM" },
    { day: "Thursday", open: "10:00 AM", close: "8:00 PM" },
    { day: "Friday", open: "10:00 AM", close: "8:00 PM" },
    { day: "Saturday", open: "9:00 AM", close: "6:00 PM" },
    { day: "Sunday", open: "11:00 AM", close: "5:00 PM" },
  ],
  services: [
    {
      id: "classic-mani",
      title: "Classic Manicure",
      description: "Shape, cuticle care, massage, and polish of your choice.",
      duration: 35,
      price: 28,
      category: "Manicures",
    },
    {
      id: "gel-mani",
      title: "Gel Manicure",
      description: "Long-wear gel color with glossy or soft-matte finish.",
      duration: 45,
      price: 45,
      category: "Manicures",
    },
    {
      id: "acrylic-full",
      title: "Acrylic Full Set",
      description: "Full acrylic set with shape consultation and finish.",
      duration: 75,
      price: 65,
      category: "Extensions",
    },
    {
      id: "dip-powder",
      title: "Dip Powder",
      description: "Durable dip color with natural or structured length.",
      duration: 60,
      price: 55,
      category: "Extensions",
    },
    {
      id: "classic-pedi",
      title: "Classic Pedicure",
      description: "Soak, exfoliation, nail care, and polish.",
      duration: 45,
      price: 38,
      category: "Pedicures",
    },
    {
      id: "spa-pedi",
      title: "Spa Pedicure",
      description: "Extended massage, mask, and luxury finish.",
      duration: 60,
      price: 55,
      category: "Pedicures",
    },
    {
      id: "gel-pedi",
      title: "Gel Pedicure",
      description: "Spa pedicure upgraded with long-wear gel color.",
      duration: 60,
      price: 58,
      category: "Pedicures",
    },
    {
      id: "addon-art",
      title: "Nail Art (per nail)",
      description: "Hand-painted designs, gems, or custom motifs.",
      duration: 10,
      price: 8,
      category: "Add-ons",
      isAddon: true,
    },
    {
      id: "addon-chrome",
      title: "Chrome Powder",
      description: "Mirror chrome or soft metallic overlay.",
      duration: 15,
      price: 15,
      category: "Add-ons",
      isAddon: true,
    },
    {
      id: "addon-french",
      title: "French Tips",
      description: "Classic or modern French finish.",
      duration: 15,
      price: 12,
      category: "Add-ons",
      isAddon: true,
    },
    {
      id: "addon-repair",
      title: "Nail Repair",
      description: "Single nail repair or reinforcement.",
      duration: 15,
      price: 10,
      category: "Add-ons",
      isAddon: true,
    },
    {
      id: "addon-paraffin",
      title: "Paraffin Wax",
      description: "Warm paraffin treatment for soft hands or feet.",
      duration: 15,
      price: 12,
      category: "Add-ons",
      isAddon: true,
    },
    {
      id: "addon-length",
      title: "Extra Length",
      description: "Additional length on acrylic or gel extensions.",
      duration: 15,
      price: 10,
      category: "Add-ons",
      isAddon: true,
    },
  ],
  serviceCategories: ["Manicures", "Pedicures", "Extensions", "Add-ons"],
  braidingHighlights: [
    {
      title: "Gallery that sells the art",
      copy: "Instagram-ready nail art portfolio — the #1 reason clients book and rebook.",
    },
    {
      title: "Add-ons built into booking",
      copy: "Manicure + art + chrome in one flow — average ticket climbs without awkward upsells.",
    },
    {
      title: "Stations for independent artists",
      copy: "Tier 4/5 rental portal so licensed nail techs can join Apex as independents.",
    },
  ],
  barbers: [
    {
      id: "lily",
      name: "Lily",
      title: "Lead Nail Artist",
      years: 10,
      bio: "Custom nail art and soft gel sets — the chair clients request for special occasions.",
      photo:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80",
      portfolio: [ART1, ART2, GEL],
    },
    {
      id: "sarah",
      name: "Sarah",
      title: "Nail Technician · Extensions",
      years: 8,
      bio: "Acrylic and dip specialist with clean structure and lasting wear.",
      photo:
        "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=800&q=80",
      portfolio: [EXT, ART3, SALON],
    },
    {
      id: "kim",
      name: "Kim",
      title: "Nail Artist",
      years: 6,
      bio: "Chrome, French, and intricate detail work — fast, precise, and photo-ready.",
      photo:
        "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=800&q=80",
      portfolio: [ART4, ART1, ART3],
    },
  ],
  gallery: [
    {
      id: "g1",
      src: ART1,
      alt: "Floral hand-painted nail art",
      tag: "Nail Art",
      artist: "Lily",
      priceFrom: 8,
    },
    {
      id: "g2",
      src: ART2,
      alt: "Soft pink gel manicure with gloss",
      tag: "Gel",
      artist: "Sarah",
      priceFrom: 45,
    },
    {
      id: "g3",
      src: ART3,
      alt: "Chrome and gem accent nails",
      tag: "Nail Art",
      artist: "Kim",
      priceFrom: 15,
    },
    {
      id: "g4",
      src: EXT,
      alt: "Long structured gel extensions",
      tag: "Extensions",
      artist: "Sarah",
      priceFrom: 65,
    },
    {
      id: "g5",
      src: SALON,
      alt: "Bright Apex Nail Studio interior",
      tag: "Salon",
    },
    {
      id: "g6",
      src: GEL,
      alt: "Classic gel manicure detail",
      tag: "Gel",
      artist: "Lily",
      priceFrom: 45,
    },
    {
      id: "g7",
      src: ART4,
      alt: "Minimalist French tip set",
      tag: "Nail Art",
      artist: "Kim",
      priceFrom: 12,
    },
    {
      id: "g8",
      src: ART2,
      alt: "Neutral luxury manicure",
      tag: "Gel",
      artist: "Lily",
      priceFrom: 45,
    },
  ],
  reviews: [
    {
      id: "r1",
      name: "Maya R.",
      rating: 5,
      text: "The nail art is unreal — Lily matched my reference photos perfectly. Studio is spotless.",
      source: "Google",
    },
    {
      id: "r2",
      name: "Jordan P.",
      rating: 5,
      text: "Booked gel + chrome online in two minutes. Add-ons were clear — no surprise upcharges at the chair.",
      source: "Booksy",
    },
    {
      id: "r3",
      name: "Alicia T.",
      rating: 5,
      text: "Cleanest nail salon I’ve been to in Buckhead. Extensions lasted weeks and still looked fresh.",
      source: "Yelp",
    },
  ],
  timeSlots: [
    "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
    "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM",
    "3:00 PM", "3:30 PM", "4:00 PM", "4:30 PM", "5:00 PM", "5:30 PM",
    "6:00 PM", "6:30 PM", "7:00 PM",
  ],
  rentalTiers: [
    {
      id: "flex",
      name: "Daily / Flex Station",
      blurb: "Part-time or trial days on the Apex floor.",
      prices: { daily: 75, weekly: 300, monthly: 1100 },
      amenities: [
        "Nail station + lamp for the booked day",
        "Shared sterilization area",
        "Client Wi-Fi",
      ],
    },
    {
      id: "standard",
      name: "Standard Weekly Station",
      blurb: "Your named nail station with a booking profile on the studio site.",
      prices: { daily: 65, weekly: 300, monthly: 1050 },
      amenities: [
        "Dedicated nail station",
        "Online booking listing",
        "Drawer + vented storage",
      ],
      badge: "Most popular",
    },
    {
      id: "prime",
      name: "Prime Front Station",
      blurb: "High-visibility station with featured artist placement.",
      prices: { daily: 95, weekly: 375, monthly: 1350 },
      amenities: [
        "Front sightline",
        "Featured booking placement",
        "Extra storage + display shelf",
      ],
      badge: "High traffic",
    },
  ],
  openChairs: [
    {
      id: "s1",
      name: "Station 4",
      location: "Main Floor",
      status: "Available Now",
      amenities: ["Full nail station", "LED lamp", "Storage"],
      preferredTier: "standard",
      note: "$300/week · Available Nov 1st — ideal for weekly independent artists.",
    },
    {
      id: "s2",
      name: "Flex Station",
      location: "Mid-week",
      status: "Part-Time / Daily",
      amenities: ["Day-rate flexible"],
      preferredTier: "flex",
      note: "Open for trial days and part-time techs.",
    },
    {
      id: "s3",
      name: "Front Station Waitlist",
      location: "Window Line",
      status: "Waitlist",
      amenities: ["Prime sightline"],
      preferredTier: "prime",
      note: "Join the waitlist for the next front-station opening.",
    },
  ],
  meta: {
    title: "Best Nail Salon in Atlanta | Custom Nail Art & Extensions · Apex Nail Studio",
    description:
      "Apex Nail Studio — luxury manicures, pedicures, gel extensions, and custom nail art with online booking and station rentals for independent nail technicians. Buckhead, Atlanta.",
  },
  footerNote:
    "Reference prototype for COTGI nail salon outreach — gallery-first booking and Tier 4/5 station rentals ready to brand for any nail studio lead.",
};
