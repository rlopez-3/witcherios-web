import {
  Camera,
  Globe2,
  MessageCircle,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

export const FOOTER_DATA = {
  brand: {
    name: "Witcherios",
    tagline: "E.",
  },
  contact: [
    { icon: MapPin, text: "Tamarindo, Guanacaste, Costa Rica" },
    { icon: Phone, text: "+506 8000-0000", href: "https://wa.me/50680000000" },
    {
      icon: Mail,
      text: "contacto@witcherios.com",
      href: "mailto:contacto@witcherios.com",
    },
  ],
  sections: [
    {
      title: "Explorar",
      links: [
        { label: "Lecturas y Tarifas", href: "/readings" },
        { label: "Rituales & Limpiezas", href: "/rituals" },
        { label: "Próximos Eventos", href: "/events" },
        { label: "Tienda Botánica", href: "/products" },
      ],
    },
    {
      title: "Nosotros",
      links: [
        { label: "Sobre Witcherios", href: "/about" },
        { label: "Preguntas Frecuentes", href: "/faq" },
        { label: "Blog y Artículos", href: "/blog" },
        { label: "Contacto Directo", href: "/contact" },
      ],
    },
  ],
  socials: [
    { label: "Instagram", icon: Camera, href: "https://instagram.com" },
    { label: "Facebook", icon: Globe2, href: "https://facebook.com" },
    {
      label: "WhatsApp",
      icon: MessageCircle,
      href: "https://wa.me/50680000000",
    },
  ],
  legal: [
    { label: "Términos y Condiciones", href: "/terms" },
    { label: "Política de Privacidad", href: "/privacy" },
    { label: "Políticas de Cancelación", href: "/cancellation" },
  ],
};
