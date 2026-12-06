// Business facts the owner still has to supply.
// Every value below is a visible placeholder: replace it before launch.
export const site = {
  name: 'Lontar Studio',
  // International format without "+" or spaces, e.g. "6281234567890".
  whatsapp: '62XXXXXXXXXX',
  whatsappDisplay: '+62 XXX-XXXX-XXXX',
  email: 'hello@lontarstudio.example',
  // Shown as the big "starting from" figure.
  priceFrom: { en: 'Rp X jt', id: 'Rp X jt' },
  // Typical days from signed brief to live site.
  days: 'XX',
  // Where you work. Add "· Remote" here once you confirm you take remote clients.
  serviceArea: 'Bali',
};

/** Root-relative path that respects the deploy base (e.g. /company on GitHub Pages). */
export function path(p: string) {
  return import.meta.env.BASE_URL.replace(/\/$/, '') + p;
}

export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
