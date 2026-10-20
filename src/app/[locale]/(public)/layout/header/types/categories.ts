export type SubCategoryItem = {
  key: string;
  items?: string[];
};

export type CategoryItem = {
  key: string;
  items?: SubCategoryItem[];
};

export const CATEGORIES: CategoryItem[] = [
  {
    key: "store",
    items: [
      {
        key: "esoteric",
        items: [
          "herramientas-de-altar",
          "decoracion-espiritual",
          "proteccion-energetica",
          "accesorios-espirituales",
          "herramientas-rituales",
          "velas-intencion-manifestacion",
          "magia-y-adivinacion",
          "velas-limpieza-proteccion-rompimiento",
          "velas-rituales-basicos",
        ],
      },
      {
        key: "herbalism",
        items: [
          "hierbas-30mg",
          "inciensos",
          "sahumerios",
          "mieles",
          "rollos-herbales",
          "aguas",
          "banos",
          "aceites-rituales-1oz",
        ],
      },
      {
        key: "holistic",
        items: [
          "cristales-y-minerales",
          "tarots",
          "pendulos",
          "oraculos",
          "productos-energeticos",
        ],
      },
    ],
  },
  {
    key: "services",
    items: [
      {
        key: "tarot",
        items: ["lecturas"],
      },
      {
        key: "rituals",
        items: [
          "magia-blanca-y-limpias",
          "magia-de-proteccion-y-defensa",
          "magia-roja-y-relaciones",
          "magia-negra-y-amarres",
          "magia-verde-y-abundancia",
          "promociones-y-combos",
        ],
      },
    ],
  },
  { key: "blog" },
  { key: "events" },
  { key: "garden" },
];
