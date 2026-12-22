export type GalleryPhoto = {
  src: string;
  alt: string;
  caption: string;
  title: string;
  width: number;
  height: number;
  objectPosition?: string;
};

export const PRIMARY_PORTRAIT: GalleryPhoto = {
  src: "/sushan-kc-khatri.jpg",
  alt: "Sushan KC Khatri — Full Stack Developer and AI/ML Engineer in Nepal",
  caption: "Sushan KC Khatri — Studio Portrait",
  title: "Sushan KC Khatri",
  width: 1086,
  height: 1448,
  objectPosition: "top",
};

export const galleryPhotos: GalleryPhoto[] = [
  {
    src: "/sushan-kc-khatri-speaker-developer-nepal.jpg",
    alt: "Sushan KC Khatri presenting in a black suit as a Full Stack Developer and Python Instructor",
    caption: "Presenting & Technical Speaking",
    title: "Sushan KC Khatri — Speaker & Developer",
    width: 610,
    height: 722,
    objectPosition: "top",
  },
  {
    src: "/sushan-kc-khatri-traditional-attire-nepal.jpg",
    alt: "Sushan KC Khatri in traditional Nepali attire wearing a marigold garland",
    caption: "Sushan KC Khatri — Lalitpur, Nepal",
    title: "Sushan KC Khatri — Traditional Attire",
    width: 900,
    height: 1600,
    objectPosition: "50% 25%",
  },
  {
    src: "/sushan-kc-khatri-portrait.jpg",
    alt: "Sushan KC Khatri outdoor portrait giving a thumbs-up",
    caption: "Sushan KC Khatri — Portrait",
    title: "Sushan KC Khatri — Portrait",
    width: 715,
    height: 710,
    objectPosition: "top",
  },
  {
    src: "/sushan-kc-khatri-full-stack-developer.jpg",
    alt: "Sushan KC Khatri full-body outdoor photo wearing black polo and jeans",
    caption: "Sushan KC Khatri — Full Stack Developer",
    title: "Sushan KC Khatri — Full Stack Developer",
    width: 1000,
    height: 1500,
    objectPosition: "50% 20%",
  },
  {
    src: "/sushan-kc-khatri-software-engineer-nepal.jpg",
    alt: "Sushan KC Khatri in formal white shirt and black trousers outdoors",
    caption: "Sushan KC Khatri — Software Engineer",
    title: "Sushan KC Khatri — Software Engineer",
    width: 1000,
    height: 1500,
    objectPosition: "50% 25%",
  },
];
