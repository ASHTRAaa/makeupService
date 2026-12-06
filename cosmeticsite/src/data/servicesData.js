export const SERVICES_DATA = [
  {
    id: "bridal-makeup",
    name: "Bridal Makeup",
    category: "Signature Bridal",
    durationNote: "2.5 – 3.5 hrs session",
    description:
      "Skin-first HD and airbrush bridal artistry tailored to Indian undertones, wedding lighting, and long ceremony hours.",
    highlights: ["Skin prep & priming", "Custom eye & lip sculpting", "Touch-up guidance"],
    image: "/images/hero-bridal.jpg",
  },
  {
    id: "party-makeup",
    name: "Party Makeup",
    category: "Celebration & Guest",
    durationNote: "60 – 90 mins session",
    description:
      "Luminous, camera-ready looks for sangeet nights, receptions, bridesmaids, and intimate family celebrations.",
    highlights: ["Soft glam or bold festive", "Lash & glow finish", "Long-wear setting"],
  },
  {
    id: "hair-styling",
    name: "Hair Styling",
    category: "Hair & Floral",
    durationNote: "45 – 75 mins session",
    description:
      "Traditional gajra buns, sculpted waves, braided crowns, and dupatta-ready bridal pinning.",
    highlights: ["Heat-protected styling", "Floral & accessory setting", "All hair lengths"],
  },
  {
    id: "facial-skincare",
    name: "Facial and Skincare",
    category: "Pre-Event Rituals",
    durationNote: "60 – 75 mins session",
    description:
      "Restorative hydration, gentle exfoliation, and pre-bridal glow rituals designed for calm, radiant skin.",
    highlights: ["Skin-type tailored", "Soothing facial massage", "Hygienic single-use kits"],
    image: "/images/skincare-ritual.jpg",
  },
  {
    id: "mehendi",
    name: "Mehendi",
    category: "Traditional Artistry",
    durationNote: "Custom by coverage",
    description:
      "Fresh, natural henna paste applied in intricate bridal motifs, minimal Arabic trails, or festive family designs.",
    highlights: ["Organic henna cones", "Bridal & guest patterns", "Rich natural stain"],
    image: "/images/mehendi-festive.jpg",
  },
  {
    id: "saree-draping",
    name: "Saree Draping",
    category: "Wardrobe Finishing",
    durationNote: "25 – 40 mins session",
    description:
      "Crisp pleats, Banarasi or Kanjeevaram pinning, and graceful double-dupatta lehenga draping that stays effortless.",
    highlights: ["Regional & classic pleats", "Double dupatta styling", "Secure comfort pinning"],
  },
  {
    id: "nail-art",
    name: "Nail Art",
    category: "Hands & Finish",
    durationNote: "45 – 60 mins session",
    description:
      "Clean cuticle care, neutral bridal French tips, subtle shimmer accents, and festive colour finishes.",
    highlights: ["Prep & shaping", "Bridal & party shades", "Minimalist metallic detail"],
  },
  {
    id: "waxing",
    name: "Waxing",
    category: "Essential Care",
    durationNote: "30 – 60 mins session",
    description:
      "Gentle, hygienic waxing rituals using soothing formulas to leave skin smooth and comfortable before events.",
    highlights: ["Sanitized disposables", "Post-care soothing gel", "Private home comfort"],
  },
  {
    id: "threading",
    name: "Threading",
    category: "Essential Care",
    durationNote: "15 – 25 mins session",
    description:
      "Precise brow shaping and facial threading tailored to frame your features naturally ahead of makeup.",
    highlights: ["Balanced brow mapping", "Gentle finish", "Fresh cotton thread"],
  },
];

export const SERVICE_NAMES = SERVICES_DATA.map((service) => service.name);
