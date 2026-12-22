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
