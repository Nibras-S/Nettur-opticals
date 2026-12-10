export type MegaMenuCard = {
  label: string;
  image: string;
  href: string;
  logo?: string;
  logoWhite?: boolean;
  contain?: boolean;
};

export type MegaMenuTab = {
  title: string;
  sectionTitle?: string;
  cards: MegaMenuCard[];
};

export type MegaMenuKey = "eyeglasses" | "sunglasses" | "contact-lenses" | "brands";

const EYE_SHAPES: MegaMenuCard[] = [
  {
    label: "SQUARE",
    image: "/images/mega-menu/eye-square.jpg",
    href: "/collections/eyeglasses?shape=square",
  },
  {
    label: "RECTANGLE",
    image: "/images/mega-menu/eye-rectangle.jpg",
    href: "/collections/eyeglasses?shape=rectangle",
  },
  {
    label: "ROUND",
    image: "/images/mega-menu/eye-round.jpg",
    href: "/collections/eyeglasses?shape=round",
  },
  {
    label: "CATEYE",
    image: "/images/mega-menu/eye-cateye.jpg",
    href: "/collections/eyeglasses?shape=cat-eye",
  },
  {
    label: "AVIATOR",
    image: "/images/mega-menu/eye-aviator.jpg",
    href: "/collections/eyeglasses?shape=aviator",
  },
  {
    label: "GEOMETRIC",
    image: "/images/mega-menu/eye-geometric.jpg",
    href: "/collections/eyeglasses?shape=geometric",
  },
];

const SUN_SHAPES: MegaMenuCard[] = [
  {
    label: "SQUARE",
    image: "/images/mega-menu/sun-square.jpg",
    href: "/collections/sunglasses?shape=square",
  },
  {
    label: "RECTANGLE",
    image: "/images/mega-menu/sun-rectangle.jpg",
    href: "/collections/sunglasses?shape=rectangle",
  },
  {
    label: "ROUND",
    image: "/images/mega-menu/sun-round.jpg",
    href: "/collections/sunglasses?shape=round",
  },
  {
    label: "CATEYE",
    image: "/images/mega-menu/sun-cateye.jpg",
    href: "/collections/sunglasses?shape=cat-eye",
  },
  {
    label: "AVIATOR",
    image: "/images/mega-menu/sun-aviator.jpg",
    href: "/collections/sunglasses?shape=aviator",
  },
  {
    label: "GEOMETRIC",
    image: "/images/mega-menu/sun-geometric.jpg",
    href: "/collections/sunglasses?shape=geometric",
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
          href: "/collections/eyeglasses?audience=men",
        },
        {
          label: "WOMEN",
          image: "/images/mega-menu/women-eyeglasses.png",
          href: "/collections/eyeglasses?audience=women",
        },
        {
          label: "KIDS",
          image: "/images/mega-menu/kids-eyeglasses.png",
          href: "/collections/eyeglasses?audience=kids",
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
          href: "/collections/eyeglasses?brand=ray-ban",
          contain: true,
        },
        {
          label: "OPTICAL EDIT",
          image: "/images/mega-menu/eye-clubmaster.jpg",
          href: "/collections/eyeglasses?brand=ray-ban",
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
          href: "/collections/sunglasses?audience=men",
        },
        {
          label: "WOMEN",
          image: "/images/mega-menu/women-sunglasses.png",
          href: "/collections/sunglasses?audience=women",
        },
        {
          label: "KIDS",
          image: "/images/mega-menu/kids-sunglasses.png",
          href: "/collections/sunglasses?audience=kids",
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
          href: "/collections/sunglasses?brand=ray-ban",
          contain: true,
        },
        {
          label: "AVIATOR CLASSICS",
          image: "/images/mega-menu/sun-aviator.jpg",
          href: "/collections/sunglasses?shape=aviator",
        },
        {
          label: "CLUBMASTER EDIT",
          image: "/images/mega-menu/sun-clubmaster.jpg",
          href: "/collections/sunglasses?feature=clubmaster",
        },
      ],
    },
    {
      title: "Powered Sunglasses",
      cards: [
        {
          label: "POLARIZED SUN",
          image: "/images/mega-menu/sun-square.jpg",
          href: "/collections/sunglasses?feature=polarized",
        },
        {
          label: "PRESCRIPTION SUN",
          image: "/images/mega-menu/sun-round.jpg",
          href: "/collections/sunglasses?feature=prescription-sun",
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
          href: "/collections/contact-lenses?lensType=distance",
        },
        {
          label: "TORIC / CYLINDRICAL",
          image: "/images/mega-menu/toric.jpg",
          href: "/collections/contact-lenses?lensType=toric",
        },
        {
          label: "MULTI-FOCAL",
          image: "/images/mega-menu/multifocal.jpg",
          href: "/collections/contact-lenses?lensType=multifocal",
        },
        {
          label: "ALL POWERS",
          image: "/images/mega-menu/contact-lenses-hero.png",
          href: "/collections/contact-lenses?power=all",
        },
      ],
    },
    {
      title: "Solution / Accessories",
      cards: [
        {
          label: "LENS SOLUTIONS",
          image: "/images/mega-menu/solution.jpg",
          href: "/collections/contact-lenses?lensType=solution",
        },
        {
          label: "CARE ACCESSORIES",
          image: "/images/mega-menu/solutions.png",
          href: "/collections/contact-lenses?lensType=accessory",
        },
      ],
    },
  ],
  brands: [
    {
      title: "Our Brands",
      sectionTitle: "A CONSIDERED SELECTION",
      cards: [
        {
          label: "OAKLEY META",
          image: "/images/brands/house-oakley.jpeg",
          href: "/collections/sunglasses?brand=oakley-meta",
          logo: "/images/brands/oakley.svg",
        },
        {
          label: "EMPORIO ARMANI",
          image: "/images/brands/house-armani.png",
          href: "/collections/sunglasses?brand=emporio-armani",
          logo: "/images/brands/emporio-armani.svg",
        },
        {
          label: "FASTRACK",
          image: "/images/brands/house-fastrack.png",
          href: "/collections/sunglasses?brand=fastrack",
          logo: "/images/brands/fastrack-wordmark.svg",
        },
        {
          label: "RAY-BAN META",
          image: "/images/brands/house-rayban.png",
          href: "/collections/sunglasses?brand=ray-ban-meta",
          logo: "/images/rayban-logo-white.png",
          logoWhite: true,
        },
        {
          label: "ESPRIT",
          image: "/images/brands/house-esprit.png",
          href: "/collections/sunglasses?brand=esprit",
          logo: "/images/brands/esprit.svg",
        },
        {
          label: "POLICE",
          image: "/images/brands/house-police.jpeg",
          href: "/collections/sunglasses?brand=police",
          logo: "/images/brands/police.svg",
        },
      ],
    },
  ],
};
