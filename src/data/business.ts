export const BUSINESS = {
  name: 'Homestyle Kitchen',
  tagline: 'Homemade catering, made fresh for pickup.',
  founded: 2016,
  ownerName: 'Maria Alvarez',
  phone: '(555) 214-7788',
  phoneHref: 'tel:+15552147788',
  email: 'hello@homestylekitchen.example',
  address: '128 Maple Street, Riverside, CA 92501',
  pickupHours: 'Pickup window: 11:00 AM – 2:00 PM, Tuesday through Sunday',
  social: {
    instagram: 'https://www.instagram.com/',
    facebook: 'https://www.facebook.com/',
  },
  about: [
    "Homestyle Kitchen started in Maria Alvarez's home kitchen in 2016, cooking for neighbors who missed a real, home-cooked meal. What began as a few weekend orders for friends has grown into a small catering operation that still cooks every dish from scratch, in small batches, using the same recipes Maria grew up with.",
    "We don't run a restaurant and we don't do delivery drivers — every order is prepared to order and picked up directly from our kitchen, so you always get food that just came off the stove. Because we cook in small batches with fresh ingredients, we ask customers to place orders a little ahead of time so we can shop, prep, and cook properly for your group.",
    'Every menu changes day to day, built around what\'s fresh and in season, and every order is sized for real gatherings — from a small family dinner to a full office lunch.',
  ],
  minLeadDays: 2,
  maxLeadDays: 14,
  minPortion: 6,
  maxPortion: 30,
} as const
