const createSlug = (name) =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export const menuItems = [
  {
    id: "buff-steam-momo",
    slug: "buff-steam-momo",
    name: "Buff Steam Momo",
    category: "Buff",
    price: 200,
    img: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=250&h=250&fit=crop",
    badge: "New",
    badgeColor: "bg-primary",
    description:
      "Freshly steamed buff momos made from whole wheat and kneaded with beta carotene rich vegetable juice. Served with our signature spicy chutney.",
  },
  {
    id: "buff-c-momo",
    slug: "buff-c-momo",
    name: "Buff C. Momo",
    category: "Buff",
    price: 200,
    img: "https://images.unsplash.com/photo-1574484284002-952d92456975?w=250&h=250&fit=crop",
    badge: "Popular",
    badgeColor: "bg-secondary",
    description:
      "Crispy fried buff momos with a golden crunch outside and juicy filling inside. A customer favorite for those who love extra texture.",
  },
  {
    id: "buff-fry-momo",
    slug: "buff-fry-momo",
    name: "Buff Fry Momo",
    category: "Buff",
    price: 200,
    img: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=250&h=250&fit=crop",
    badge: "",
    badgeColor: "",
    description:
      "Deep-fried buff momos tossed in aromatic spices. Perfectly crispy on the outside with a flavorful buff filling.",
  },
  {
    id: "buff-jhol-momo",
    slug: "buff-jhol-momo",
    name: "Buff Jhol Momo",
    category: "Buff",
    price: 200,
    img: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=250&h=250&fit=crop",
    badge: "Recommended",
    badgeColor: "bg-blue-500",
    description:
      "Steamed buff momos served in a rich, tangy jhol (soup) with herbs and spices. A comforting Nepali classic.",
  },
  {
    id: "buff-momo",
    slug: "buff-momo",
    name: "Buff Momo",
    category: "Buff",
    price: 150,
    img: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=200&h=200&fit=crop",
    badge: "",
    badgeColor: "",
    description:
      "Classic steamed buff momos — soft, juicy, and served with homemade tomato chutney and sesame sauce.",
  },
  {
    id: "chicken-steam-momo",
    slug: "chicken-steam-momo",
    name: "Chicken Steam Momo",
    category: "Chicken",
    price: 200,
    img: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=250&h=250&fit=crop",
    badge: "New",
    badgeColor: "bg-primary",
    description:
      "Tender chicken-filled momos steamed to perfection. Light, healthy, and packed with savory flavor.",
  },
  {
    id: "chicken-c-momo",
    slug: "chicken-c-momo",
    name: "Chicken C. Momo",
    category: "Chicken",
    price: 220,
    img: "https://images.unsplash.com/photo-1574484284002-952d92456975?w=250&h=250&fit=crop",
    badge: "Popular",
    badgeColor: "bg-secondary",
    description:
      "Crunchy pan-fried chicken momos with a caramelized exterior. Served hot with spicy dipping sauce.",
  },
  {
    id: "chicken-fry-momo",
    slug: "chicken-fry-momo",
    name: "Chicken Fry Momo",
    category: "Chicken",
    price: 200,
    img: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=250&h=250&fit=crop",
    badge: "",
    badgeColor: "",
    description:
      "Golden deep-fried chicken momos with a crispy shell and juicy chicken filling. Best enjoyed with our house chutney.",
  },
  {
    id: "chicken-jhol-momo",
    slug: "chicken-jhol-momo",
    name: "Chicken Jhol Momo",
    category: "Chicken",
    price: 200,
    img: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=250&h=250&fit=crop",
    badge: "Recommended",
    badgeColor: "bg-blue-500",
    description:
      "Chicken momos bathed in a warm, spiced jhol broth. A hearty dish perfect for cold days.",
  },
  {
    id: "veg-steam-momo",
    slug: "veg-steam-momo",
    name: "Veg Steam Momo",
    category: "Veg",
    price: 130,
    img: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=200&h=200&fit=crop",
    badge: "",
    badgeColor: "",
    description:
      "Steamed vegetable momos filled with cabbage, carrot, and aromatic spices. A light and delicious vegetarian option.",
  },
  {
    id: "veg-fry-momo",
    slug: "veg-fry-momo",
    name: "Veg Fry Momo",
    category: "Veg",
    price: 150,
    img: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=200&h=200&fit=crop",
    badge: "New",
    badgeColor: "bg-primary",
    description:
      "Crispy fried vegetable momos with a mix of fresh seasonal veggies. Great as a snack or appetizer.",
  },
  {
    id: "veg-c-momo",
    slug: "veg-c-momo",
    name: "Veg C. Momo",
    category: "Veg",
    price: 170,
    img: "https://images.unsplash.com/photo-1574484284002-952d92456975?w=200&h=200&fit=crop",
    badge: "",
    badgeColor: "",
    description:
      "Pan-fried vegetable momos with a satisfying crunch. Served with mint chutney and spicy tomato sauce.",
  },
];

export const getMenuItemBySlug = (slug) =>
  menuItems.find((item) => item.slug === slug);

export const getMenuByCategory = (category) =>
  menuItems.filter((item) => item.category === category);

export const categories = ["Buff", "Chicken", "Veg"];

export { createSlug };
