export const site = {
  name: "Nettur Opticals",
  tagline: "We Make Better Visions.",
  address:
    "City Tower, near Sangamam Auditorium, Good Shed Road, Palissery, Thalassery, Kannur, Kerala 670101, India.",
  phone: "+91 98461 12555",
  telephone: "+919846112555",
  landlines: [
    { label: "0490 234 3442", href: "+914902343442" },
    { label: "0490 235 1442", href: "+914902351442" },
  ],
  email: "netturopticals@gmail.com",
  establishedYear: null as number | null,
  hours: null as string | null,
  maps:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Nettur Opticals City Tower Thalassery Kerala 670101"),
};
export const navigation = [
  ["Home", "/"],
  ["Eyeglasses", "/collections/eyeglasses"],
  ["Sunglasses", "/collections/sunglasses"],
  ["Contact Lenses", "/collections/contact-lenses"],
  ["Eye Care", "/eye-care"],
  ["Our Technology", "/technology"],
  ["Our Brands", "/brands"],
  ["Gallery", "/gallery"],
  ["Contact", "/contact"],
] as const;
export function whatsapp(topic?: string) {
  const message = topic
    ? `Hello Nettur Opticals, I would like to enquire about ${topic}. Please share more details.`
    : "Hello Nettur Opticals, I would like to enquire about your optical products and services. Please share more details.";
  return `https://wa.me/919846112555?text=${encodeURIComponent(message)}`;
}
export const collections = [
  {
    slug: "eyeglasses",
    title: "Eyeglasses",
    label: "EVERYDAY, EXTRAORDINARY",
    image: "/images/eyeglasses.webp",
    alt: "Tortoiseshell eyeglasses photographed on a pale surface",
    description:
      "Frames that feel like you. Explore shapes, colours and everyday possibilities with personal guidance on fit.",
    headline: "A fresh perspective. A familiar you.",
    intro:
      "From quiet classics to a more expressive silhouette, your frames should feel as natural as they look. Let us help you find a shape that suits your face, your routine and your personal style.",
    details: [
      [
        "Find your shape",
        "Explore round, rectangular and expressive silhouettes. Ask our team about the frames currently available.",
      ],
      [
        "Make it personal",
        "Talk through your preferences, everyday use and prescription needs before choosing a frame.",
      ],
      [
        "Comfort comes first",
        "A considered fit matters. Visit us for guidance on frame sizing and suitability.",
      ],
    ],
  },
  {
    slug: "sunglasses",
    title: "Sunglasses",
    label: "A DIFFERENT KIND OF SHADE",
    image: "/images/sunglasses.webp",
    alt: "Black sunglasses in a minimalist studio composition",
    description:
      "A little shade. A lot of character. Discover sunglasses that bring your individual style into focus.",
    headline: "Made for your sunny side.",
    intro:
      "For slow weekends, long drives and the everyday outdoors. Discover a look you love and speak to our team about lens options and suitability before you choose.",
    details: [
      [
        "Your signature look",
        "Explore understated shapes and bold silhouettes, with current styles available to enquire about in store.",
      ],
      [
        "Know your lenses",
        "Ask about the protection and lens features of a specific pair. Our team can help you compare your options.",
      ],
      [
        "Try them in person",
        "Visit our Thalassery store to find a shape and fit that work for you.",
      ],
    ],
  },
  {
    slug: "contact-lenses",
    title: "Contact Lenses",
    label: "A LIGHTER WAY TO SEE",
    image: "/images/contact-lenses.webp",
    alt: "Close-up of an eye, illustrating contact lens enquiries",
    description:
      "Freedom from frames, with informed guidance. Enquire about contact lens options and professional suitability advice.",
    headline: "Your world. Without the frame.",
    intro:
      "Contact lenses are a personal choice that starts with the right advice. Speak to our team about available options, your prescription and the professional guidance you may need.",
    details: [
      [
        "Start with a conversation",
        "Tell us about your current prescription and whether you are new to contact lenses.",
      ],
      [
        "Find suitable options",
        "Ask about the contact lens types currently available and the suitability guidance required.",
      ],
      [
        "Care, considered",
        "Discuss handling, care instructions and appropriate professional follow-up before making a choice.",
      ],
    ],
  },
  {
    slug: "optical-lenses",
    title: "Optical Lenses",
    label: "THE DETAILS MAKE THE DIFFERENCE",
    image: "/images/lenses.webp",
    alt: "Close-up detail of an eyeglass frame and lenses",
    description:
      "Thoughtful lens choices for your prescription, routine and the way you see the world.",
    headline: "Clarity, considered.",
    intro:
      "Your prescription is only part of the conversation. Tell us how you spend your day so we can discuss lens options with your needs in mind.",
    details: [
      [
        "Your everyday needs",
        "Share how you use your glasses at work, at home and outdoors.",
      ],
      [
        "Understand your options",
        "Enquire about lens designs, materials and coatings currently available for your prescription.",
      ],
      [
        "Optical experience",
        "Our background in optical manufacturing informs a careful, quality-focused approach to lens selection.",
      ],
    ],
  },
];
export const approach = [
  {
    title: "Experience that matters.",
    text: "An optical journey rooted in manufacturing and distribution, shaped around helping people see better.",
  },
  {
    title: "Precision with purpose.",
    text: "An appreciation for optical technology and the small details behind a comfortable pair of glasses.",
  },
  {
    title: "A personal point of view.",
    text: "Time to understand your preferences, answer your questions and help you make an informed choice.",
  },
  {
    title: "Room to discover.",
    text: "A considered selection of eyewear and lens options to explore with our team in Thalassery.",
  },
];
export const timeline = [
  [
    "Our beginnings",
    "An optical foundation",
    "Nettur Opticals began its journey with a focus on optical products.",
  ],
  [
    "Manufacturing",
    "Understanding the details",
    "A manufacturing background helped shape the company’s understanding of optical products.",
  ],
  [
    "Distribution",
    "A wider perspective",
    "The business expanded into the distribution of high-grade optical products.",
  ],
  [
    "Personal guidance",
    "A considered experience",
    "The company profile describes an eye clinic and a glass studio for frame, lens and contact lens selection.",
  ],
  [
    "Optical laboratory",
    "A focus on precision",
    "An optical laboratory background reflects the company’s emphasis on technology and quality.",
  ],
];
// Populate only after the owner confirms current stock and permission to show logos.
export const brands: { name: string; logo: string }[] = [];
// Publish only services confirmed by the business owner. Current enquiries are handled directly.
export const confirmedServices: {
  name: string;
  description: string;
  image: string;
}[] = [];
export const enquiryTopics = [
  [
    "Frame selection & fitting",
    "Find a frame that feels like you, with guidance on shape and fit.",
  ],
  [
    "Lens consultation",
    "Discuss your prescription, daily routine and optical lens options.",
  ],
  [
    "Contact lens guidance",
    "Ask about current options and the professional suitability advice you need.",
  ],
  [
    "Vision examination enquiries",
    "Contact the store to confirm current services and appointment availability.",
  ],
];
export const gallery = [
  {
    src: "/images/hero.webp",
    alt: "Woman wearing oversized sunglasses in warm natural light",
    category: "Sunglasses",
    title: "A sunny point of view",
  },
  {
    src: "/images/eyeglasses.webp",
    alt: "Tortoiseshell eyeglass frame on a pale surface",
    category: "Eyewear",
    title: "The everyday essential",
  },
  {
    src: "/images/man.webp",
    alt: "Portrait of a man wearing prescription eyeglasses",
    category: "Eyewear",
    title: "A frame of your own",
  },
  {
    src: "/images/sunglasses.webp",
    alt: "Black sunglasses in a studio still life",
    category: "Sunglasses",
    title: "In the details",
  },
  {
    src: "/images/contact-lenses.webp",
    alt: "Close-up of an eye in natural light",
    category: "Eye Care",
    title: "A closer look",
  },
  {
    src: "/images/lenses.webp",
    alt: "A detail of eyeglasses and optical lenses",
    category: "Eyewear",
    title: "A clearer perspective",
  },
];
export const galleryCategories = ["All", "Eyewear", "Sunglasses", "Eye Care"];
