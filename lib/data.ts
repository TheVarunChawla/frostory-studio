import type { BlogPost, Category, GalleryItem, Review, Story } from "@/lib/types";

export const categories: Category[] = [
  {
    title: "Birthday Cakes",
    slug: "birthday-cakes",
    description: "Personal designs for first birthdays, milestone birthdays, and quiet family surprises.",
    startingPrice: 399,
    image: "/images/menu/34-eggless-chocolate-truffle-cake-500g.jpg"
  },
  {
    title: "Anniversary Cakes",
    slug: "anniversary-cakes",
    description: "Elegant cakes with initials, florals, memories, and flavours that feel like your story.",
    startingPrice: 399,
    image: "/images/menu/14-eggless-red-velvet-heart-cake.jpg"
  },
  {
    title: "Brownies",
    slug: "brownies",
    description: "Fudgy, giftable brownie boxes for celebrations, thank-yous, and late-night cravings.",
    startingPrice: 119,
    image: "/images/menu/47-eggless-fudge-brownie.jpg"
  },
  {
    title: "Cupcakes",
    slug: "cupcakes",
    description: "Small-batch cupcakes for parties, office treats, bridesmaids, and children.",
    startingPrice: 119,
    image: "/images/menu/20-eggless-chocolate-cupcake.jpg"
  },
  {
    title: "Bento Cakes",
    slug: "bento-cakes",
    description: "Tiny cakes with big feelings, made for sweet notes and intimate surprises.",
    startingPrice: 299,
    image: "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?q=80&w=1200&auto=format&fit=crop"
  },
  {
    title: "Tea Cakes",
    slug: "tea-cakes",
    description: "Our signature eggless tea cakes — soft, homestyle, perfect with chai.",
    startingPrice: 219,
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
    startingPrice: 399,
    flavours: ["Vanilla", "Strawberry", "Chocolate"],
    image: "/images/menu/34-eggless-chocolate-truffle-cake-500g.jpg",
    alt: "Pastel birthday cake with frosting flowers"
  },
  {
    id: "g2",
    title: "Classic Chocolate Anniversary",
    slug: "classic-chocolate-anniversary",
    category: "Anniversary Cakes",
    description: "Rich chocolate sponge, ganache layers, and a clean floral finish.",
    startingPrice: 449,
    flavours: ["Belgian Chocolate", "Hazelnut", "Mocha"],
    image: "/images/menu/14-eggless-red-velvet-heart-cake.jpg",
    alt: "Chocolate anniversary cake"
  },
  {
    id: "g3",
    title: "Fudge Brownie Box",
    slug: "fudge-brownie-box",
    category: "Brownies",
    description: "Dense fudge brownies packed for gifting with optional notes and ribbons.",
    startingPrice: 119,
    flavours: ["Walnut", "Classic Fudge", "Nutella"],
    image: "/images/menu/47-eggless-fudge-brownie.jpg",
    alt: "Chocolate brownie pieces"
  },
  {
    id: "g4",
    title: "Rosette Cupcake Set",
    slug: "rosette-cupcake-set",
    category: "Cupcakes",
    description: "Six or twelve cupcakes with buttercream rosettes and custom colour palettes.",
    startingPrice: 119,
    flavours: ["Vanilla", "Red Velvet", "Chocolate"],
    image: "/images/menu/20-eggless-chocolate-cupcake.jpg",
    alt: "Cupcakes with frosting"
  },
  {
    id: "g5",
    title: "Tiny Love Bento",
    slug: "tiny-love-bento",
    category: "Bento Cakes",
    description: "A cute bento cake for notes, apologies, proposals, and small wins.",
    startingPrice: 299,
    flavours: ["Chocolate", "Vanilla", "Pineapple"],
    image: "/images/menu/17-eggless-chocolate-bento-cake-v2.jpg",
    alt: "Small bento cake"
  },
  {
    id: "g6",
    title: "Festive Dessert Hamper",
    slug: "festive-dessert-hamper",
    category: "Tea Cakes",
    description: "Curated brownies, cupcakes, cookies, and mini cakes for festive gifting.",
    startingPrice: 699,
    flavours: ["Assorted", "Chocolate", "Seasonal"],
    image: "/images/menu/49-eggless-chocolate-chips-tea-cake.jpg",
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
    image: "/images/menu/34-eggless-chocolate-truffle-cake-500g.jpg"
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
    image: "/images/menu/17-eggless-chocolate-bento-cake-v2.jpg"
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
    image: "/images/menu/47-eggless-fudge-brownie.jpg"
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
  ["How early should I order?", "Custom cakes need just 1 day notice. Larger or themed designs may need a little more time."],
  ["Do you make eggless cakes?", "Yes — every Frostory cake is 100% eggless."],
  ["Do you deliver across Delhi NCR?", "Yes, we deliver across Delhi from Patel Nagar. Share your address on WhatsApp for confirmation."],
  ["Can I share a reference image?", "Yes. The order form supports reference uploads, and WhatsApp is best for quick visual discussions."]
];

export const menuItems: { category: string; items: [string, number][] }[] = [
  { category: "Whole Cakes (500g)", items: [["Eggless Vanilla Cake",399],["Eggless Pineapple Cake",399],["Eggless Butterscotch Cake",399],["Eggless Choco Vanilla Cake",399],["Eggless Classic Chocolate Cake",429],["Eggless Black Forest Cake",429],["Eggless Chocolate Truffle Cake",449],["Eggless Chocolate Mud Cake",449],["Eggless KitKat Cake",449],["Eggless Blueberry Cake",449],["Eggless Fresh Fruit Cake",449],["Eggless Belgian Chocolate Cake",479],["Eggless Strawberry Cream Cake",499],["Eggless Red Velvet Cake",525],["Eggless Almond Fresh Fruit Cake",549]] },
  { category: "Whole Cakes (1kg)", items: [["Eggless Chocolate Truffle Cake (1kg)", 899]] }, 
  { category: "Heart-Shaped Cakes (500g)", items: [["Eggless Butterscotch Heart Cake",449],["Eggless Red Velvet Heart Cake",499],["Eggless Belgian Chocolate Heart Cake",499]] },
  { category: "Pastries (Square)", items: [["Eggless Pineapple Pastry",129],["Eggless Classic Truffle Pastry",129],["Eggless Dutch Truffle Pastry",139],["Eggless Hazelnut Praline Pastry",139],["Eggless Rich Chocolate Pastry",149],["Eggless Mango Cheesecake Slice",249]] },
  { category: "Bento Cakes (300g)", items: [["Eggless Chocolate Bento Cake",299],["Eggless Vanilla Bento Cake",299],["Eggless Red Velvet Bento Cake",349]] },
  { category: "Cupcakes", items: [["Eggless Vanilla Cupcake",119],["Eggless Chocolate Cupcake",119],["Eggless Red Velvet Cupcake",119],["Eggless Blueberry Cupcake",119],["Eggless Strawberry Cupcake",119]] },
  { category: "Jar Cakes (200g)", items: [["Eggless Chocolate Jar Cake",149],["Eggless Vanilla Jar Cake",159],["Eggless Strawberry Jar Cake",159],["Eggless Blueberry Jar Cake",159],["Eggless Choco Mud Jar Cake",179]] },
  { category: "Brownies, Lava & Cookies", items: [["Eggless Fudge Brownie",119],["Eggless Cookie Brownie",119],["Eggless Choco Lava Cake",119],["Eggless Millionaire Brownie",129],["Eggless Chocolate Chip Cookies (Pack of 4)",149],["Eggless Walnut Brownie",159]] },
  { category: "Tea Cakes (200g)", items: [["Eggless Chocolate Chips Tea Cake",219],["Eggless Whole Wheat Jaggery Tea Cake",299],["Eggless Walnut Jaggery Tea Cake",299]] },
  { category: "Cold Coffee (250ml)", items: [["Classic Cold Coffee",149],["Vanilla Cold Coffee",159],["Chocolate Cold Coffee",169],["Hazelnut Cold Coffee",179],["Chocolate Jar Cake + Classic Cold Coffee Combo",249]] },
];
