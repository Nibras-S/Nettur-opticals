export type MegaMenuCard = {
  label: string;
  image: string;
  href: string;
  contain?: boolean;
};

export type MegaMenuTab = {
  title: string;
  sectionTitle?: string;
  cards: MegaMenuCard[];
};

export type MegaMenuKey = "eyeglasses" | "sunglasses" | "contact-lenses";

const EYE_SHAPES: MegaMenuCard[] = [
  {
    label: "SQUARE",
    image: "/images/mega-menu/eye-square.jpg",
    href: "/products?shape=square",
  },
  {
    label: "RECTANGLE",
    image: "/images/mega-menu/eye-rectangle.jpg",
    href: "/products?shape=rectangle",
  },
  {
    label: "ROUND",
    image: "/images/mega-menu/eye-round.jpg",
    href: "/products?shape=round",
  },
  {
    label: "CATEYE",
    image: "/images/mega-menu/eye-cateye.jpg",
    href: "/products?shape=cat-eye",
  },
  {
    label: "AVIATOR",
    image: "/images/mega-menu/eye-aviator.jpg",
    href: "/products?shape=aviator",
  },
  {
    label: "GEOMETRIC",
    image: "/images/mega-menu/eye-geometric.jpg",
    href: "/products?shape=geometric",
  },
];

const SUN_SHAPES: MegaMenuCard[] = [
  {
    label: "SQUARE",
    image: "/images/mega-menu/sun-square.jpg",
    href: "/products?shape=square",
  },
  {
    label: "RECTANGLE",
    image: "/images/mega-menu/sun-rectangle.jpg",
    href: "/products?shape=rectangle",
  },
  {
    label: "ROUND",
    image: "/images/mega-menu/sun-round.jpg",
    href: "/products?shape=round",
  },
  {
    label: "CATEYE",
    image: "/images/mega-menu/sun-cateye.jpg",
    href: "/products?shape=cat-eye",
  },
  {
    label: "AVIATOR",
    image: "/images/mega-menu/sun-aviator.jpg",
    href: "/products?shape=aviator",
  },
  {
    label: "GEOMETRIC",
    image: "/images/mega-menu/sun-geometric.jpg",
    href: "/products?shape=geometric",
  },
];

export const megaMenus: Record<MegaMenuKey, MegaMenuTab[]> = {
  eyeglasses: [
    {
      title: "Buying for",
      cards: [
        {
          label: "MEN",
          image: "/images/mega-menu/men-eyeglasses.png",
          href: "/collections/eyeglasses",
        },
        {
          label: "WOMEN",
          image: "/images/mega-menu/women-eyeglasses.png",
          href: "/collections/eyeglasses",
        },
        {
          label: "KIDS",
          image: "/images/mega-menu/kids-eyeglasses.png",
          href: "/collections/eyeglasses",
        },
      ],
    },
    {
      title: "By Shape",
      cards: EYE_SHAPES,
    },
    {
      title: "By Brand",
      sectionTitle: "CURATED EYEWEAR",
      cards: [
        {
          label: "RAY-BAN",
          image: "/images/rayban/0rb3025_001_58_030a_new.png",
          href: "/brands",
          contain: true,
        },
        {
          label: "OPTICAL EDIT",
          image: "/images/mega-menu/eye-clubmaster.jpg",
          href: "/collections/eyeglasses",
        },
      ],
    },
    {
      title: "Special Powers",
      cards: [
        {
          label: "BLU SCREEN LENSES",
          image: "/images/lenses.webp",
          href: "/collections/optical-lenses",
        },
        {
          label: "PROGRESSIVE & BIFOCAL",
          image: "/images/eyeglasses.webp",
          href: "/collections/optical-lenses",
        },
      ],
    },
  ],
  sunglasses: [
    {
      title: "Buying for",
      cards: [
        {
          label: "MEN",
          image: "/images/mega-menu/men-sunglasses.png",
          href: "/collections/sunglasses",
        },
        {
          label: "WOMEN",
          image: "/images/mega-menu/women-sunglasses.png",
          href: "/collections/sunglasses",
        },
        {
          label: "KIDS",
          image: "/images/mega-menu/kids-sunglasses.png",
          href: "/collections/sunglasses",
        },
      ],
    },
    {
      title: "By Shape",
      cards: SUN_SHAPES,
    },
    {
      title: "By Brand",
      sectionTitle: "FEATURED SUNGLASSES",
      cards: [
        {
          label: "RAY-BAN",
          image: "/images/rayban/0rb3793__001_31__p21__shad__qt.png",
          href: "/brands",
          contain: true,
        },
        {
          label: "AVIATOR CLASSICS",
          image: "/images/mega-menu/sun-aviator.jpg",
          href: "/collections/sunglasses",
        },
        {
          label: "CLUBMASTER EDIT",
          image: "/images/mega-menu/sun-clubmaster.jpg",
          href: "/collections/sunglasses",
        },
      ],
    },
    {
      title: "Powered Sunglasses",
      cards: [
        {
          label: "POLARIZED SUN",
          image: "/images/mega-menu/sun-square.jpg",
          href: "/collections/sunglasses",
        },
        {
          label: "PRESCRIPTION SUN",
          image: "/images/mega-menu/sun-round.jpg",
          href: "/collections/optical-lenses",
        },
      ],
    },
  ],
  "contact-lenses": [
    {
      title: "Contact Lenses",
      sectionTitle: "CLEAR CONTACTS",
      cards: [
        {
          label: "DISTANCE POWER",
          image: "/images/mega-menu/distance.jpg",
          href: "/collections/contact-lenses",
        },
        {
          label: "TORIC / CYLINDRICAL",
          image: "/images/mega-menu/toric.jpg",
          href: "/collections/contact-lenses",
        },
        {
          label: "MULTI-FOCAL",
          image: "/images/mega-menu/multifocal.jpg",
          href: "/collections/contact-lenses",
        },
        {
          label: "ALL POWERS",
          image: "/images/mega-menu/contact-lenses-hero.png",
          href: "/collections/contact-lenses",
        },
      ],
    },
    {
      title: "Solution / Accessories",
      cards: [
        {
          label: "LENS SOLUTIONS",
          image: "/images/mega-menu/solution.jpg",
          href: "/collections/contact-lenses",
        },
        {
          label: "CARE ACCESSORIES",
          image: "/images/mega-menu/solutions.png",
          href: "/collections/contact-lenses",
        },
      ],
    },
  ],
};
