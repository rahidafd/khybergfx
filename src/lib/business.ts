// Facts from docs/business-brief.md. Change them there first, then here.
// Name, address and phone must stay identical everywhere they appear.

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://khybergfx.vercel.app"
).replace(/\/$/, "");

export const business = {
  name: "Khyber Graphics",
  address: {
    full: "Shop #5, Mohallah Landi Kandi Bazar, Sufaid Dheri, Peshawar 25001, Pakistan",
    street: "Shop #5, Mohallah Landi Kandi Bazar, Sufaid Dheri",
    locality: "Peshawar",
    region: "Khyber Pakhtunkhwa",
    postalCode: "25001",
    country: "PK",
  },
  phone: {
    display: "0332 9307788",
    e164: "+923329307788",
    schema: "+92-332-9307788",
  },
  geo: { lat: 33.97826, lng: 71.49041 },
  hours: { opens: "09:00", closes: "21:30" },
  openedOn: "2020-02",
  profiles: {
    facebook: "https://www.facebook.com/KhyberGFX/",
    instagram: "https://www.instagram.com/khyber_graphics/",
    // Google Business Profile link is still TBD in the brief.
  },
} as const;

export const links = {
  whatsapp: (text?: string) =>
    `https://wa.me/${business.phone.e164.slice(1)}` +
    (text ? `?text=${encodeURIComponent(text)}` : ""),
  tel: `tel:${business.phone.e164}`,
  directions: `https://www.google.com/maps/dir/?api=1&destination=${business.geo.lat},${business.geo.lng}`,
  map: `https://www.google.com/maps/search/?api=1&query=${business.geo.lat},${business.geo.lng}`,
};

/**
 * Direct Google review link (g.page/.../review). TBD in the brief: until
 * Rahid has it, the Reviews page sends people to the shop on Google Maps.
 */
export const googleReviewUrl: string | null = null;

/** Easypaisa details for the safe-wording page (docs/PLAN.md, Phase 4). */
export const easypaisa = {
  helpline: { short: "3737", long: "042-111-003-737", tel: "tel:042111003737" },
  complaints: { host: "sunwai.sbp.org.pk", url: "https://sunwai.sbp.org.pk" },
  site: "https://www.easypaisa.com.pk",
} as const;
