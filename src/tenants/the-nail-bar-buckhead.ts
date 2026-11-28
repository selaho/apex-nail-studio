import type { TenantBrand } from "@/lib/tenant-types";

const HERO = "/tenants/the-nail-bar-buckhead/hero.png";
const PEDI = "/tenants/the-nail-bar-buckhead/pedi-stations.png";
const FLOOR = "/tenants/the-nail-bar-buckhead/gallery-floor.png";

/** Supplemental nail-art stills (Unsplash) for portfolio depth beyond on-site photos. */
const ART1 =
  "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1200&q=80";
const ART2 =
  "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=1200&q=80";
const ART3 =
  "https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=1200&q=80";
const ART4 =
  "https://images.unsplash.com/photo-1607779097040-26e80aa78e5e?auto=format&fit=crop&w=1200&q=80";
const ART5 =
  "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=1200&q=80";

export const theNailBarBuckheadTenant: TenantBrand = {
  id: "the-nail-bar-buckhead",
  shop: {
    name: "The Nail Bar Buckhead",
    shortName: "The Nail Bar Buckhead",
    tagline: "Buckhead’s nail lounge — art, gel & the bar.",
    subtitle:
      "Walk into a bright Peachtree Rd studio for manicures, pedicures, long-nail design, and custom art. Wine-ready lounge energy with VIP appointments and walk-ins welcome.",
    phone: "(404) 941-9571",
    phoneHref: "tel:+14049419571",
    smsHref: "sms:+14049419571",
    email: "thenailbarbuckhead@gmail.com",
    address: "3222 Peachtree Rd NE, Atlanta, GA 30305, USA",
    mapsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=3222+Peachtree+Rd+NE,+Atlanta,+GA+30305",
    mapsEmbed:
      "https://maps.google.com/maps?q=3222+Peachtree+Rd+NE,+Atlanta,+GA+30305&t=&z=15&ie=UTF8&iwloc=&output=embed",
    rating: 4.4,
    reviewCount: 1098,
    instagram: "@thenailbarbuckhead",
    facebook: "https://www.facebook.com/TheNailBarBuckhead",
    locationLabel: "Buckhead · Peachtree Rd",
    heroImage: HERO,
    heroEyebrow: "3222 Peachtree · Co-branded with COTGI",
    badges: [
      "Walk-ins Welcome",
      "VIP Appointments Available",
      "Nail Art Specialists",
    ],
  },
  theme: {
    // Clean white marble floor + silver mirrors + black pedi chairs from the real studio
    charcoal: "#F7F7F8",
    surface: "#FFFFFF",
    mutedBarber: "#EEF0F3",
    brass: "#C0A062",
    amber: "#A8894F",
    offwhite: "#1A1A1A",
  },
  features: { braiding: false, rentals: true },
  partner: {
    name: "COTGI",
    tagline: "Check. Fix. Grow.",
    url: "https://www.cotgi.com/",
    blurb:
      "The Nail Bar Buckhead × COTGI — gallery-first booking, add-on upsells, and a digital presence that matches the Peachtree lounge.",
  },
  hours: [
    { day: "Monday", open: "9:30 AM", close: "8:00 PM" },
    { day: "Tuesday", open: "9:30 AM", close: "8:00 PM" },
    { day: "Wednesday", open: "9:30 AM", close: "8:00 PM" },
    { day: "Thursday", open: "9:30 AM", close: "8:00 PM" },
    { day: "Friday", open: "9:30 AM", close: "8:00 PM" },
    { day: "Saturday", open: "9:30 AM", close: "8:00 PM" },
    { day: "Sunday", open: "11:30 AM", close: "6:00 PM" },
  ],
  services: [
    {
      id: "classic-mani",
      title: "Classic Manicure",
      description: "Shape, cuticle care, light massage, and polish — Buckhead-ready finish.",
      duration: 35,
      price: 30,
      category: "Manicures",
    },
    {
      id: "gel-mani",
      title: "Gel Manicure",
      description: "Long-wear gel color under the studio’s LED lamps — glossy or soft matte.",
      duration: 45,
      price: 48,
      category: "Manicures",
    },
    {
      id: "acrylic-full",
      title: "Acrylic / Long Nail Full Set",
      description: "Specialty long-nail sets with structure and custom length.",
      duration: 90,
      price: 70,
      category: "Extensions",
    },
    {
      id: "dip-powder",
      title: "Dip Powder",
      description: "Durable dip color with natural or structured length.",
      duration: 60,
      price: 58,
      category: "Extensions",
    },
    {
      id: "classic-pedi",
      title: "Classic Pedicure",
      description: "Soak, exfoliation, nail care, and polish in the spa pedi chairs.",
      duration: 45,
      price: 40,
      category: "Pedicures",
    },
    {
      id: "spa-pedi",
      title: "Spa Pedicure",
      description: "Extended massage and luxury finish — fur-pillow pedi lounge vibes.",
      duration: 60,
      price: 58,
      category: "Pedicures",
    },
    {
      id: "gel-pedi",
      title: "Gel Pedicure",
      description: "Spa pedicure upgraded with long-wear gel color.",
      duration: 60,
      price: 62,
      category: "Pedicures",
    },
    {
      id: "addon-art",
      title: "Nail Art (per nail)",
      description: "Hand-painted designs, gems, or custom motifs — their Instagram specialty.",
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
      price: 12,
      category: "Add-ons",
      isAddon: true,
    },
  ],
  serviceCategories: ["Manicures", "Pedicures", "Extensions", "Add-ons"],
  braidingHighlights: [
    {
      title: "The Bar experience",
      copy: "Wine-ready lounge on Peachtree — a social Buckhead vibe, not a strip-mall nail shop.",
    },
    {
      title: "Art & long-nail specialists",
      copy: "Design-forward sets that match what clients already follow on @thenailbarbuckhead.",
    },
    {
      title: "Book + walk-in ready",
      copy: "Online booking with add-ons, plus clear walk-in / VIP appointment messaging.",
    },
  ],
  barbers: [
    {
      id: "lily",
      name: "Lily",
      title: "Lead Nail Artist",
      years: 9,
      bio: "Custom art and long-nail design — the tech clients request from Instagram refs.",
      photo:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80",
      portfolio: [ART2, ART4, ART1],
    },
    {
      id: "sarah",
      name: "Sarah",
      title: "Nail Technician · Gel & Pedi",
      years: 7,
      bio: "Clean gel sets and spa pedicures in the starburst-mirror lounge.",
      photo:
        "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=800&q=80",
      portfolio: [ART1, PEDI, ART3],
    },
    {
      id: "kim",
      name: "Kim",
      title: "Nail Artist · Extensions",
      years: 6,
      bio: "Acrylic and dip structure with chrome and French detail work.",
      photo:
        "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=800&q=80",
      portfolio: [ART5, ART3, ART2],
    },
  ],
  gallery: [
    {
      id: "g1",
      src: FLOOR,
      alt: "Manicure floor and wine bar at The Nail Bar Buckhead",
      tag: "Salon",
    },
    {
      id: "g2",
      src: PEDI,
      alt: "Spa pedicure chairs with sunburst mirrors",
      tag: "Salon",
    },
    {
      id: "g3",
      src: ART1,
      alt: "Soft gel manicure detail",
      tag: "Gel",
      artist: "Sarah",
      priceFrom: 48,
    },
    {
      id: "g4",
      src: ART2,
      alt: "Hand-painted floral nail art",
      tag: "Nail Art",
      artist: "Lily",
      priceFrom: 8,
    },
    {
      id: "g5",
      src: ART3,
      alt: "Glossy pink gel finish",
      tag: "Gel",
      artist: "Kim",
      priceFrom: 48,
    },
    {
      id: "g6",
      src: ART4,
      alt: "Chrome and gem accent set",
      tag: "Nail Art",
      artist: "Lily",
      priceFrom: 15,
    },
    {
      id: "g7",
      src: ART5,
      alt: "Long structured extension set",
      tag: "Extensions",
      artist: "Kim",
      priceFrom: 70,
    },
    {
      id: "g8",
      src: HERO,
      alt: "Bright Peachtree Rd studio floor",
      tag: "Salon",
    },
  ],
  reviews: [
    {
      id: "r1",
      name: "Buckhead regular",
      rating: 5,
      text: "Detail-oriented nail art and a spotless studio — the wine lounge vibe makes it feel like a night out, not a chore.",
      source: "Google",
    },
    {
      id: "r2",
      name: "Maya L.",
      rating: 5,
      text: "Walked in for gel, added chrome at the chair with clear pricing. Fast, clean, and Instagram-ready.",
      source: "Yelp",
    },
    {
      id: "r3",
      name: "Priya S.",
      rating: 5,
      text: "Pedi chairs are so comfortable and the space is bright and modern. Booking online would save so many phone calls.",
      source: "Google",
    },
  ],
  timeSlots: [
    "9:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
    "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM",
    "3:00 PM", "3:30 PM", "4:00 PM", "4:30 PM", "5:00 PM", "5:30 PM",
    "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM",
  ],
  rentalTiers: [
    {
      id: "flex",
      name: "Daily / Flex Station",
      blurb: "Part-time or trial days on the Buckhead floor.",
      prices: { daily: 80, weekly: 325, monthly: 1200 },
      amenities: [
        "Nail station + LED lamp",
        "Shared sterilization",
        "Client Wi-Fi",
      ],
    },
    {
      id: "standard",
      name: "Standard Weekly Station",
      blurb: "Named station with booking profile on the Nail Bar site.",
      prices: { daily: 70, weekly: 300, monthly: 1100 },
      amenities: [
        "Dedicated nail station",
        "Online booking listing",
        "Drawer storage",
      ],
      badge: "Most popular",
    },
    {
      id: "prime",
      name: "Prime Front Station",
      blurb: "High-visibility station near the Peachtree sightline.",
      prices: { daily: 100, weekly: 390, monthly: 1400 },
      amenities: [
        "Front / lounge sightline",
        "Featured booking placement",
        "Extra display shelf",
      ],
      badge: "High traffic",
    },
  ],
  openChairs: [
    {
      id: "s1",
      name: "Station 4",
      location: "Manicure Row",
      status: "Available Now",
      amenities: ["Full nail station", "LED lamp", "Mirror wall"],
      preferredTier: "standard",
      note: "$300/week · Available for independent artists on Peachtree.",
    },
    {
      id: "s2",
      name: "Pedi Flex",
      location: "Spa Pedi Line",
      status: "Part-Time / Daily",
      amenities: ["Spa pedi chair", "Day-rate flexible"],
      preferredTier: "flex",
      note: "Open for trial days and weekend coverage.",
    },
    {
      id: "s3",
      name: "Front Station Waitlist",
      location: "Lounge / Bar sightline",
      status: "Waitlist",
      amenities: ["Prime guest flow"],
      preferredTier: "prime",
      note: "Join the waitlist for the next front-station opening.",
    },
  ],
  meta: {
    title:
      "The Nail Bar Buckhead | Best Nail Salon on Peachtree Rd · Custom Nail Art & Gel",
    description:
      "The Nail Bar Buckhead at 3222 Peachtree Rd NE — manicures, pedicures, long nails, and custom nail art with online booking. Walk-ins welcome in Buckhead, Atlanta.",
  },
  footerNote:
    "Co-branded COTGI demo for The Nail Bar Buckhead — real studio photos, Buckhead hours, and a booking flow built for nail art + add-ons.",
};
