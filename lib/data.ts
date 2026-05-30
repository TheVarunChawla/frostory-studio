import type { BlogPost, Category, GalleryItem, Review, Story } from "@/lib/types";

export const categories: Category[] = [
  {
    title: "Birthday Cakes",
    slug: "birthday-cakes",
    description: "Personal designs for first birthdays, milestone birthdays, and quiet family surprises.",
    startingPrice: 1200,
    image: "https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec?q=80&w=1200&auto=format&fit=crop"
  },
  {
    title: "Anniversary Cakes",
    slug: "anniversary-cakes",
    description: "Elegant cakes with initials, florals, memories, and flavours that feel like your story.",
    startingPrice: 1500,
    image: "https://images.unsplash.com/photo-1464195244916-405fa0a82545?q=80&w=1200&auto=format&fit=crop"
  },
  {
    title: "Brownies",
    slug: "brownies",
    description: "Fudgy, giftable brownie boxes for celebrations, thank-yous, and late-night cravings.",
    startingPrice: 499,
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=1200&auto=format&fit=crop"
  },
  {
    title: "Cupcakes",
    slug: "cupcakes",
    description: "Small-batch cupcakes for parties, office treats, bridesmaids, and children.",
    startingPrice: 600,
    image: "https://images.unsplash.com/photo-1519869325930-281384150729?q=80&w=1200&auto=format&fit=crop"
  },
  {
    title: "Bento Cakes",
    slug: "bento-cakes",
    description: "Tiny cakes with big feelings, made for sweet notes and intimate surprises.",
    startingPrice: 699,
    image: "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?q=80&w=1200&auto=format&fit=crop"
  },
  {
    title: "Seasonal Specials",
    slug: "seasonal-specials",
    description: "Festival boxes, winter flavours, themed hampers, and limited menus.",
    startingPrice: 799,
    image: "https://images.unsplash.com/photo-1514517220035-12786a5673e2?q=80&w=1200&auto=format&fit=crop"
  }
];

export const galleryItems: GalleryItem[] = [
  {
    id: "g1",
    title: "Pastel Birthday Garden",
    slug: "pastel-birthday-garden",
    category: "Birthday Cakes",
    description: "A soft pink vanilla cake with edible pearls, florals, and a handwritten topper.",
    startingPrice: 1600,
    flavours: ["Vanilla", "Strawberry", "Chocolate"],
    image: categories[0].image,
    alt: "Pastel birthday cake with frosting flowers"
  },
  {
    id: "g2",
    title: "Classic Chocolate Anniversary",
    slug: "classic-chocolate-anniversary",
    category: "Anniversary Cakes",
    description: "Rich chocolate sponge, ganache layers, and a clean floral finish.",
    startingPrice: 1800,
    flavours: ["Belgian Chocolate", "Hazelnut", "Mocha"],
    image: categories[1].image,
    alt: "Chocolate anniversary cake"
  },
  {
    id: "g3",
    title: "Fudge Brownie Box",
    slug: "fudge-brownie-box",
    category: "Brownies",
    description: "Dense fudge brownies packed for gifting with optional notes and ribbons.",
    startingPrice: 499,
    flavours: ["Walnut", "Classic Fudge", "Nutella"],
    image: categories[2].image,
    alt: "Chocolate brownie pieces"
  },
  {
    id: "g4",
    title: "Rosette Cupcake Set",
    slug: "rosette-cupcake-set",
    category: "Cupcakes",
    description: "Six or twelve cupcakes with buttercream rosettes and custom colour palettes.",
    startingPrice: 600,
    flavours: ["Vanilla", "Red Velvet", "Chocolate"],
    image: categories[3].image,
    alt: "Cupcakes with frosting"
  },
  {
    id: "g5",
    title: "Tiny Love Bento",
    slug: "tiny-love-bento",
    category: "Bento Cakes",
    description: "A cute bento cake for notes, apologies, proposals, and small wins.",
    startingPrice: 699,
    flavours: ["Chocolate", "Vanilla", "Pineapple"],
    image: categories[4].image,
    alt: "Small bento cake"
  },
  {
    id: "g6",
    title: "Festive Dessert Hamper",
    slug: "festive-dessert-hamper",
    category: "Seasonal Specials",
    description: "Curated brownies, cupcakes, cookies, and mini cakes for festive gifting.",
    startingPrice: 999,
    flavours: ["Assorted", "Chocolate", "Seasonal"],
    image: categories[5].image,
    alt: "Festive dessert table"
  }
];

export const stories: Story[] = [
  {
    id: "s1",
    title: "The Cake With Nani's Favorite Flowers",
    slug: "nani-favorite-flowers",
    occasion: "70th Birthday",
    story:
      "A family wanted a cake that felt like their grandmother's old garden. The final design used soft florals, a gentle vanilla sponge, and a message from every grandchild.",
    memoryNotes: "Keep the palette gentle, like old family photographs.",
    date: "2026-02-12",
    image: categories[0].image
  },
  {
    id: "s2",
    title: "A Bento Cake For The First Yes",
    slug: "first-yes-bento",
    occasion: "Proposal",
    story:
      "A tiny cake carried a very big question. It was packed with a custom note, delivered quietly, and became part of a new beginning.",
    memoryNotes: "Minimal design, one line, plenty of feeling.",
    date: "2026-03-05",
    image: categories[4].image
  },
  {
    id: "s3",
    title: "Brownies For A New Office",
    slug: "new-office-brownies",
    occasion: "Corporate Gift",
    story:
      "A founder ordered small brownie boxes for her first team celebration. Each box carried a handwritten thank-you.",
    memoryNotes: "Giftable, neat, warm, and easy to share.",
    date: "2026-04-18",
    image: categories[2].image
  }
];

export const reviews: Review[] = [
  {
    id: "r1",
    name: "Ritika",
    rating: 5,
    occasion: "Birthday Cake",
    review: "The cake looked exactly like our reference and tasted so fresh. Sheetal made the whole ordering process very easy."
  },
  {
    id: "r2",
    name: "Aman",
    rating: 5,
    occasion: "Brownie Box",
    review: "Ordered brownie boxes for my team. Packaging, taste, and delivery were all on point."
  },
  {
    id: "r3",
    name: "Neha",
    rating: 5,
    occasion: "Anniversary Cake",
    review: "It felt personal, not like a regular bakery cake. Everyone asked where it was from."
  }
];

export const blogPosts: BlogPost[] = [
  {
    title: "How To Choose A Birthday Cake Theme",
    slug: "choose-birthday-cake-theme",
    category: "Birthday Ideas",
    excerpt: "A practical guide for turning a person's likes, colours, and memories into one cake design."
  },
  {
    title: "Cake Care Tips For Delhi NCR Weather",
    slug: "cake-care-delhi-weather",
    category: "Cake Care Tips",
    excerpt: "How to store, travel with, and serve celebration cakes safely in warm weather."
  },
  {
    title: "Behind The Oven: Why Small Batches Matter",
    slug: "why-small-batches-matter",
    category: "Behind The Oven",
    excerpt: "A look at how home baking keeps texture, freshness, and attention personal."
  }
];

export const faqs = [
  ["How early should I order?", "For custom cakes, 3 to 5 days is ideal. Larger or themed designs may need more time."],
  ["Do you make eggless cakes?", "Yes. Eggless options are available for most flavours."],
  ["Do you deliver across Delhi NCR?", "Delivery depends on area, timing, and cake size. Share your address on WhatsApp for confirmation."],
  ["Can I share a reference image?", "Yes. The order form supports reference uploads, and WhatsApp is best for quick visual discussions."]
];
