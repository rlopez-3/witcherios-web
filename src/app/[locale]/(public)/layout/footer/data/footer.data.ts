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
  },
  contact: [
    { icon: MapPin, text: "Tamarindo, Guanacaste, Costa Rica" },
    { icon: Phone, text: "+506 72936760", href: "https://wa.me/50672936760" },
    {
      icon: Mail,
      text: "witcheriostienda@gmail.com",
      href: "mailto:witcheriostienda@gmail.com",
    },
  ],
  sections: [
    {
      title: "Explorar",
      links: [
        { label: "Productos", href: "/store" },
        { label: "Lecturas de Tarot", href: "/services/readings" },
        { label: "Rituales", href: "/services/rituals" },
        { label: "Blog", href: "/blog" },
      ],
    },
  ],
  socials: {
    title: "Redes Sociales",
    links: [
      {
        label: "Instagram",
        icon: Camera,
        href: "https://instagram.com/witcherios",
      },
      {
        label: "Facebook",
        icon: Globe2,
        href: "https://facebook.com/Witcherios/",
      },
      {
        label: "WhatsApp",
        icon: MessageCircle,
        href: "https://wa.me/50672936760",
      },
      {
        label: "Comunidad Aquelarre",
        icon: MessageCircle,
        href: "https://wa.me/50672936760",
      },
    ],
  },
  legal: [
    { label: "Términos y Condiciones", href: "/terms" },
    { label: "Política de Privacidad", href: "/privacy" },
    { label: "Políticas de Cancelación", href: "/cancellation" },
  ],
};
