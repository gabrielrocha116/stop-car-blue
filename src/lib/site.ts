/**
 * Central business config. Phone/address/hours/social handles below are
 * placeholders — swap for the real Stop Car Blu data before launch.
 */
export const site = {
  name: "Stop Car Blu",
  tagline: "Oficina especializada em carros esportivos e importados",
  url: "https://www.stopcarblu.com.br",
  phoneDisplay: "(11) 4002-8922",
  phoneE164: "+551140028922",
  whatsappNumber: "5511940028922",
  whatsappMessage: "Olá! Quero agendar uma avaliação para meu carro.",
  email: "contato@stopcarblu.com.br",
  address: {
    street: "Av. das Nações Unidas, 1200",
    district: "Vila Olímpia",
    city: "São Paulo",
    state: "SP",
    zip: "04578-000",
    country: "BR",
    mapsUrl: "https://maps.google.com/?q=Stop+Car+Blu",
  },
  hours: [
    { day: "Segunda a sexta", time: "08:00 – 18:30" },
    { day: "Sábado", time: "08:00 – 13:00" },
    { day: "Domingo", time: "Fechado" },
  ],
  social: {
    instagram: "https://instagram.com/stopcarblu",
    facebook: "https://facebook.com/stopcarblu",
  },
  geo: {
    latitude: -23.5955,
    longitude: -46.6890,
  },
} as const;

export function whatsappHref(message: string = site.whatsappMessage) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
