import type { TenantBrand } from "@/lib/tenant-types";

const HERO = "/tenants/nail-shadow-buckhead/hero.png";
const RECEPTION = "/tenants/nail-shadow-buckhead/reception.jpg";
const INTERIOR = "/tenants/nail-shadow-buckhead/interior.jpg";
const POLISH = "/tenants/nail-shadow-buckhead/polish-wall.jpg";
const STATION = "/tenants/nail-shadow-buckhead/station.jpg";
const TEAM = "/tenants/nail-shadow-buckhead/team.jpg";
const ART_CROCODILE = "/tenants/nail-shadow-buckhead/art-crocodile.jpg";
const ART_NEON = "/tenants/nail-shadow-buckhead/art-neon.jpg";
const ART_LAVENDER = "/tenants/nail-shadow-buckhead/art-lavender.jpg";
const ART_RED = "/tenants/nail-shadow-buckhead/art-red.jpg";
const ART_PINK = "/tenants/nail-shadow-buckhead/art-pink-wall.jpg";
const ART_AURA = "/tenants/nail-shadow-buckhead/art-aura.jpg";
const ART_BEE = "/tenants/nail-shadow-buckhead/art-bee.jpg";
const ART_SPONGE = "/tenants/nail-shadow-buckhead/art-spongebob.png";

export const nailShadowBuckheadTenant: TenantBrand = {
  id: "nail-shadow-buckhead",
  shop: {
    name: "Nail Shadow Buckhead",
    shortName: "Nail Shadow",
    tagline: "Buckhead’s premier nail salon — serving Atlanta since 1990.",
    subtitle:
      "Peachtree Battle luxury manis, spa pedicures, acrylic, SNS, Gel-X, and hand-painted art. Sterilized tools, unhurried care, and thousands of colors on the wall.",
    phone: "(404) 365-9846",
    phoneHref: "tel:+14043659846",
    smsHref: "sms:+14043659846",
    email: "info@nailshadow.com",
    address: "2391 Peachtree Rd B3, Atlanta, GA 30305, USA",
    mapsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=2391+Peachtree+Rd+NE+Suite+B3,+Atlanta,+GA+30305",
    mapsEmbed:
      "https://maps.google.com/maps?q=2391+Peachtree+Rd+NE+Suite+B3,+Atlanta,+GA+30305&t=&z=15&ie=UTF8&iwloc=&output=embed",
    rating: 4.8,
    reviewCount: 707,
    instagram: "@nailshadow",
    locationLabel: "Peachtree Battle · Suite B3",
    heroImage: HERO,
    heroEyebrow: "2391 Peachtree · Co-branded with COTGI",
    badges: [
      "Serving Atlanta Since 1990",
      "Hand-Painted Nail Art",
      "Gel-X & Acrylic",
    ],
  },
  theme: {
    // Soft grey salon + brand pink accents from Nail Shadow logo
    charcoal: "#F4F5F7",
    surface: "#FFFFFF",
    mutedBarber: "#ECEEF2",
    brass: "#D46A8E",
    amber: "#B84E72",
    offwhite: "#1A1A1A",
  },
  features: { braiding: false, rentals: true },
  partner: {
    name: "COTGI",
    tagline: "Check. Fix. Grow.",
    url: "https://www.cotgi.com/",
    blurb:
      "Nail Shadow Buckhead × COTGI — gallery-first booking for a Peachtree Battle salon known for art, spa pedis, and 30+ years in Atlanta.",
  },
  hours: [
    { day: "Monday", open: "10:00 AM", close: "7:00 PM" },
    { day: "Tuesday", open: "10:00 AM", close: "7:00 PM" },
    { day: "Wednesday", open: "10:00 AM", close: "7:00 PM" },
    { day: "Thursday", open: "10:00 AM", close: "7:00 PM" },
    { day: "Friday", open: "10:00 AM", close: "7:00 PM" },
    { day: "Saturday", open: "10:00 AM", close: "7:00 PM" },
    { day: "Sunday", open: "11:00 AM", close: "5:00 PM" },
  ],
  services: [
    {
      id: "basic-mani",
      title: "Basic Manicure",
      description: "Shape, cuticle care, polish — from the Buckhead menu.",
      duration: 30,
      price: 25,
      category: "Manicures",
    },
    {
      id: "gel-mani",
      title: "Gel Manicure",
      description: "Long-wear gel color with clean shaping and finish.",
      duration: 45,
      price: 40,
      category: "Manicures",
    },
    {
      id: "spa-pedi",
      title: "Spa Pedicure",
      description: "Signature spa pedicure ritual — start of the $40–$90 ladder.",
      duration: 50,
      price: 40,
      category: "Pedicures",
    },
    {
      id: "deluxe-pedi",
      title: "Deluxe Spa Pedicure",
      description: "Extended massage and luxury finish mid-tier ritual.",
      duration: 65,
      price: 65,
      category: "Pedicures",
    },
    {
      id: "vip-pedi",
      title: "VIP Spa Pedicure",
      description: "Top pedicure ritual — the foot & leg massage guests rave about.",
      duration: 80,
      price: 90,
      category: "Pedicures",
    },
    {
      id: "acrylic-fs",
      title: "Acrylic Full Set",
      description: "Acrylic enhancements — price varies with length and design.",
      duration: 90,
      price: 55,
      category: "Extensions",
    },
    {
      id: "sns-dip",
      title: "SNS Dip Powder",
      description: "Durable dip color with precise shaping.",
      duration: 55,
      price: 50,
      category: "Extensions",
    },
    {
      id: "builder-gel",
      title: "Builder Gel",
      description: "Structured builder gel set for strength and shape.",
      duration: 90,
      price: 65,
      category: "Extensions",
    },
    {
      id: "gelx",
      title: "Gel-X",
      description: "Soft gel extensions — length and design priced from.",
      duration: 90,
      price: 70,
      category: "Extensions",
    },
    {
      id: "addon-art",
      title: "Hand-Painted Nail Art",
      description: "Custom art per nail — florals, characters, neon, marble, and more.",
      duration: 15,
      price: 10,
      category: "Add-ons",
      isAddon: true,
    },
    {
      id: "addon-chrome",
      title: "Chrome / Glitter",
      description: "Chrome powder or dense glitter overlay.",
      duration: 15,
      price: 15,
      category: "Add-ons",
      isAddon: true,
    },
    {
      id: "addon-gems",
      title: "Gems / Charms",
      description: "Rhinestones, stars, and dimensional accents.",
      duration: 10,
      price: 8,
      category: "Add-ons",
      isAddon: true,
    },
    {
      id: "addon-french",
      title: "French / Aura",
      description: "Classic French or soft aura ombré finish.",
      duration: 15,
      price: 12,
      category: "Add-ons",
      isAddon: true,
    },
    {
      id: "addon-removal",
      title: "Gel / Dip / Gel-X Removal",
      description: "Safe soak-off before a fresh set.",
      duration: 20,
      price: 15,
      category: "Add-ons",
      isAddon: true,
    },
    {
      id: "addon-length",
      title: "Extra Length / Design",
      description: "Additional length or complex design surcharge — priced from.",
      duration: 15,
      price: 10,
      category: "Add-ons",
      isAddon: true,
    },
  ],
  serviceCategories: ["Manicures", "Pedicures", "Extensions", "Add-ons"],
  braidingHighlights: [
    {
      title: "Buckhead’s premier nail salon",
      copy: "Serving Atlanta since 1990 from Peachtree Battle — sterilized tools and unhurried care.",
    },
    {
      title: "Art that stops the scroll",
      copy: "Hand-painted sets from neon crocodile to honeybee — bring inspo photos; artists deliver.",
    },
    {
      title: "Thousands of colors",
      copy: "Floor-to-ceiling polish wall plus spa pedi rituals from $40 to $90.",
    },
  ],
  barbers: [
    {
      id: "tan",
      name: "Tan",
      title: "Lead Nail Artist",
      years: 15,
      bio: "Spectacular sets and great conversation — the tech guests hunt down across Buckhead.",
      photo:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80",
      portfolio: [ART_CROCODILE, ART_NEON, ART_BEE],
    },
    {
      id: "amy",
      name: "Amy",
      title: "Nail Technician",
      years: 10,
      bio: "Fabulous, cheerful work — a Buckhead favorite for gel and clean shaping.",
      photo:
        "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=800&q=80",
      portfolio: [ART_AURA, ART_LAVENDER, ART_PINK],
    },
    {
      id: "mia",
      name: "Mia",
      title: "Nail Artist · SNS & Gel",
      years: 8,
      bio: "SNS shaping and polish application guests recommend after every visit.",
      photo:
        "https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=800&q=80",
      portfolio: [ART_RED, ART_SPONGE, ART_PINK],
    },
  ],
  gallery: [
    {
      id: "g1",
      src: RECEPTION,
      alt: "Nail Shadow Buckhead reception and polish wall",
      tag: "Salon",
    },
    {
      id: "g2",
      src: INTERIOR,
      alt: "Manicure floor and pedicure alcoves",
      tag: "Salon",
    },
    {
      id: "g3",
      src: POLISH,
      alt: "OPI and Essie polish wall",
      tag: "Salon",
    },
    {
      id: "g4",
      src: STATION,
      alt: "Black glass manicure station",
      tag: "Salon",
    },
    {
      id: "g5",
      src: ART_CROCODILE,
      alt: "Neon crocodile gel art set",
      tag: "Nail Art",
      artist: "Tan",
      priceFrom: 10,
    },
    {
      id: "g6",
      src: ART_NEON,
      alt: "Neon pink abstract wave set",
      tag: "Nail Art",
      artist: "Tan",
      priceFrom: 10,
    },
    {
      id: "g7",
      src: ART_LAVENDER,
      alt: "Lavender marble with rhinestones",
      tag: "Nail Art",
      artist: "Amy",
      priceFrom: 8,
    },
    {
      id: "g8",
      src: ART_BEE,
      alt: "Honeybee and honeycomb hand-painted set",
      tag: "Nail Art",
      artist: "Tan",
      priceFrom: 10,
    },
    {
      id: "g9",
      src: ART_AURA,
      alt: "Soft peach aura manicure with star charm",
      tag: "Gel",
      artist: "Amy",
      priceFrom: 40,
    },
    {
      id: "g10",
      src: ART_RED,
      alt: "Cherry red set with black swirl art",
      tag: "Nail Art",
      artist: "Mia",
      priceFrom: 10,
    },
    {
      id: "g11",
      src: ART_PINK,
      alt: "Bubblegum pink gel against polish wall",
      tag: "Gel",
      artist: "Mia",
      priceFrom: 40,
    },
    {
      id: "g12",
      src: TEAM,
      alt: "Guest and tech at Nail Shadow Buckhead",
      tag: "Salon",
    },
  ],
  reviews: [
    {
      id: "r1",
      name: "Marianne Craft",
      rating: 5,
      text: "Best pedicure & foot & leg massage EVER! Chronic pain eliminated for the first time in weeks.",
      source: "Google",
    },
    {
      id: "r2",
      name: "Jess Robinson",
      rating: 5,
      text: "Tan is the absolute best! Spectacular nails and great conversation — best nail technician I’ve ever had.",
      source: "Google",
    },
    {
      id: "r3",
      name: "Nilam Vaughan",
      rating: 5,
      text: "Julia and the team got the birthday girl’s vision to come true with specialized nail art.",
      source: "Google",
    },
  ],
  timeSlots: [
    "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
    "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM", "2:00 PM", "2:30 PM",
    "3:00 PM", "3:30 PM", "4:00 PM", "4:30 PM", "5:00 PM", "5:30 PM",
    "6:00 PM", "6:30 PM",
  ],
  rentalTiers: [
    {
      id: "flex",
      name: "Daily / Flex Station",
      blurb: "Trial days in Peachtree Battle.",
      prices: { daily: 90, weekly: 360, monthly: 1350 },
      amenities: ["Nail station", "Shared sterilization", "Client Wi-Fi"],
    },
    {
      id: "standard",
      name: "Standard Weekly Station",
      blurb: "Named station with booking profile on Nail Shadow.",
      prices: { daily: 80, weekly: 330, monthly: 1200 },
      amenities: ["Dedicated station", "Online booking listing", "Drawer storage"],
      badge: "Most popular",
    },
    {
      id: "prime",
      name: "Prime Front Station",
      blurb: "High-visibility station near reception and polish wall.",
      prices: { daily: 110, weekly: 420, monthly: 1550 },
      amenities: ["Reception sightline", "Featured booking", "Display shelf"],
      badge: "High traffic",
    },
  ],
  openChairs: [
    {
      id: "s1",
      name: "Station 5",
      location: "Manicure Floor",
      status: "Available Now",
      amenities: ["Glass-top station", "Task light"],
      preferredTier: "standard",
      note: "$330/week · Open for independent artists.",
    },
    {
      id: "s2",
      name: "Pedi Flex",
      location: "Pedi Alcove",
      status: "Part-Time / Daily",
      amenities: ["Spa pedi chair", "Day-rate flexible"],
      preferredTier: "flex",
      note: "Weekend and coverage days welcome.",
    },
    {
      id: "s3",
      name: "Front Waitlist",
      location: "Near polish wall",
      status: "Waitlist",
      amenities: ["Prime guest flow"],
      preferredTier: "prime",
      note: "Join the waitlist for the next front opening.",
    },
  ],
  meta: {
    title:
      "Nail Shadow Buckhead | Premier Nail Salon on Peachtree Rd · Since 1990",
    description:
      "Nail Shadow Buckhead at 2391 Peachtree Rd Suite B3 — gel, acrylic, SNS, Gel-X, spa pedicures, and hand-painted nail art. Serving Atlanta since 1990.",
  },
  footerNote:
    "Co-branded COTGI demo for Nail Shadow Buckhead — real salon photos, menu pricing, and Peachtree Battle hours.",
};
