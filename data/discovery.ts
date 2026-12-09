// Style inspiration, not a statement of current stock or material availability.
export const frameShapes = [
  {
    name: "Square",
    image: "/images/rayban/0rw4011__601_1z__p21__shad__qt.png",
    detail: "A defined silhouette",
    path: "M28 39 Q24 39 24 45 L27 68 Q28 75 37 75 L61 75 Q68 75 70 68 L73 46 Q74 39 66 39 Z",
  },
  {
    name: "Rectangle",
    image: "/images/rayban/0rb2234__901_31__p21__shad__qt.png",
    detail: "Clean, familiar lines",
    path: "M25 45 Q22 45 24 52 L27 67 Q29 71 36 71 L63 71 Q69 71 71 66 L74 50 Q75 45 68 45 Z",
  },
  {
    name: "Round",
    image: "/images/rayban/0rb8551__928480__p21__shad__qt.png",
    detail: "A softer point of view",
    path: "M73 56 A25 24 0 1 1 23 56 A25 24 0 1 1 73 56 Z",
  },
  {
    name: "Cat-eye",
    image: "/images/rayban/0rw40146011m_123.png",
    detail: "A little expression",
    path: "M19 37 Q41 41 65 43 Q78 45 72 60 Q68 77 47 77 Q29 77 25 61 Z",
  },
  {
    name: "Aviator",
    image: "/images/rayban/0rb3025_001_58_030a_new.png",
    detail: "An enduring shape",
    path: "M27 38 Q21 39 23 50 Q25 73 42 81 Q54 88 65 73 Q75 59 73 46 Q72 37 61 37 Z",
  },
  {
    name: "Geometric",
    image: "/images/rayban/0rb3791__001_13__p21__shad__qt.png",
    detail: "A different angle",
    path: "M35 34 L64 34 L77 50 L67 75 L38 79 L22 60 L24 45 Z",
  },
];
export const designStories = [
  {
    name: "The frame",
    label: "SHAPE & CHARACTER",
    title: "A frame of your own.",
    text: "Quietly classic or a little more expressive. Start with a silhouette you love, then talk to our team about fit, materials and the options available in store.",
    image: "/images/eyeglasses.webp",
    alt: "Tortoiseshell and metal eyeglasses in an illustrative still life",
    href: "/collections/eyeglasses",
    cta: "Explore eyeglasses",
  },
  {
    name: "The lens",
    label: "YOUR EVERYDAY PERSPECTIVE",
    title: "Look a little closer.",
    text: "Your routine is part of the picture. Discuss your prescription, how you use your glasses and the lens choices that may suit your needs.",
    image: "/images/contact-lenses.webp",
    alt: "Close-up of an eye, illustrating personal vision needs",
    href: "/collections/optical-lenses",
    cta: "Explore optical lenses",
  },
  {
    name: "The fit",
    label: "COMFORT, CONSIDERED",
    title: "It should feel like you.",
    text: "The right look deserves a comfortable fit. Visit our Thalassery store for a conversation about frame shape, sizing and your personal preferences.",
    image: "/images/man.webp",
    alt: "Illustrative portrait of a man wearing round eyeglasses",
    href: "/contact",
    cta: "Find your fit in store",
  },
];
export const collectionEditorial: Record<
  string,
  {
    image: string;
    alt: string;
    topics: { title: string; image: string; alt: string; topic: string }[];
  }
> = {
  eyeglasses: {
    image: "/images/man.webp",
    alt: "Portrait of a man in round eyeglasses — illustrative styling inspiration",
    topics: [
      {
        title: "Shape & style",
        image: "/images/eyeglasses.webp",
        alt: "An eyeglass frame in a pale still life",
        topic: "eyeglass frame shapes and styles",
      },
      {
        title: "Fit & comfort",
        image: "/images/man.webp",
        alt: "A man wearing eyeglasses",
        topic: "eyeglass frame fitting",
      },
      {
        title: "Lens choices",
        image: "/images/contact-lenses.webp",
        alt: "Close-up detail of an eye",
        topic: "optical lens choices",
      },
    ],
  },
  sunglasses: {
    image: "/images/hero.webp",
    alt: "Fashion portrait of a woman in sunglasses — illustrative styling inspiration",
    topics: [
      {
        title: "Find your style",
        image: "/images/hero.webp",
        alt: "Woman wearing oversized sunglasses",
        topic: "sunglass styles",
      },
      {
        title: "The details",
        image: "/images/sunglasses.webp",
        alt: "Black sunglasses photographed on a pale surface",
        topic: "sunglass lens options",
      },
      {
        title: "Try in store",
        image: "/images/eyeglasses.webp",
        alt: "Eyewear still life",
        topic: "trying sunglasses in store",
      },
    ],
  },
  "contact-lenses": {
    image: "/images/contact-lenses.webp",
    alt: "A close-up of an eye — illustrative contact lens enquiry photography",
    topics: [
      {
        title: "Getting started",
        image: "/images/contact-lenses.webp",
        alt: "Detail of an eye",
        topic: "getting started with contact lenses",
      },
      {
        title: "Your options",
        image: "/images/lenses.webp",
        alt: "Eyewear illustrating a choice of vision options",
        topic: "contact lens availability",
      },
      {
        title: "Personal guidance",
        image: "/images/man.webp",
        alt: "Illustrative portrait in eyeglasses",
        topic: "contact lens suitability guidance",
      },
    ],
  },
  "optical-lenses": {
    image: "/images/lenses.webp",
    alt: "Eyeglasses illustrating optical lens choices",
    topics: [
      {
        title: "Daily routine",
        image: "/images/man.webp",
        alt: "Man wearing eyeglasses",
        topic: "lenses for my daily routine",
      },
      {
        title: "Lens options",
        image: "/images/lenses.webp",
        alt: "A close-up view of eyeglasses",
        topic: "optical lens options",
      },
      {
        title: "Ask our team",
        image: "/images/contact-lenses.webp",
        alt: "A close-up of an eye",
        topic: "lens consultation",
      },
    ],
  },
};
