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
        key: "velas-esotericas",
        items: [
          "intencion-manifestacion",
          "pareja-vinculos",
          "velas-intencionadas",
          "velas-basicas",
          "limpia-proteccion",
          "veladoras-objetivo-espiritual",
        ],
      },
      {
        key: "artefactos",
        items: [
          "decoracion-espiritual",
          "herramientas-de-altar",
          "proteccion-energetica",
          "accesorios-espirituales",
          "herramientas-rituales",
        ],
      },
      {
        key: "herbolaria",
        items: [
          "banos-herbales",
          "rollos-herbales",
          "sales-de-bano",
          "aguas-esotericas",
          "inciensos",
          "mieles",
          "sahumerios",
          "insumos",
          "aceites-puros",
          "aceites",
          "extractos",
          "hierbas",
        ],
      },
      {
        key: "infusiones",
        items: ["infusiones-espirituales"],
      },
      {
        key: "otros",
        items: [
          "feromonas",
          "pendulos",
          "oraculos",
          "cristales-y-minerales",
          "tarots",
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
