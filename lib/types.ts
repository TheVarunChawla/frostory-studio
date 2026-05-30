export type Category = {
  title: string;
  slug: string;
  description: string;
  startingPrice: number;
  image: string;
};

export type GalleryItem = {
  id: string;
  title: string;
  slug: string;
  category: string;
  description: string;
  startingPrice: number;
  flavours: string[];
  image: string;
  alt: string;
};

export type Story = {
  id: string;
  title: string;
  slug: string;
  occasion: string;
  story: string;
  memoryNotes: string;
  date: string;
  image: string;
};

export type Review = {
  id: string;
  name: string;
  rating: number;
  review: string;
  occasion: string;
};

export type BlogPost = {
  title: string;
  slug: string;
  category: string;
  excerpt: string;
};
