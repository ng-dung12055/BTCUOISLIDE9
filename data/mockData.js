export const topCategories = [
  {
    id: "pizza",
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80",
    title: "Pizza",
  },
  {
    id: "burger",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80",
    title: "Burgers",
  },
  {
    id: "steak",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80",
    title: "Steak",
  },
  {
    id: "pasta",
    image:
      "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=900&q=80",
    title: "Pasta",
  },
  {
    id: "salad",
    image:
      "https://images.unsplash.com/photo-1546793665-c74683f339c1?auto=format&fit=crop&w=900&q=80",
    title: "Salads",
  },
];

export const popularItems = [
  {
    categoryId: "pizza",
    deliveryTime: "20-30 min",
    description:
      "A bright, fresh Margherita pizza with tomato sauce, mozzarella, and basil on a crisp crust.",
    id: "food-1",
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=900&q=80",
    name: "Food 1",
    origin: "Viet Nam",
    price: 1,
    rating: 4.8,
  },
  {
    categoryId: "salad",
    deliveryTime: "15-20 min",
    description:
      "A cool green bowl with avocado, cucumber, lime, and a light citrus dressing.",
    id: "food-2",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80",
    name: "Food 2",
    origin: "Da Nang",
    price: 3,
    rating: 4.6,
  },
  {
    categoryId: "burger",
    deliveryTime: "25-35 min",
    description:
      "A grilled beef burger with cheddar, lettuce, tomato, and a house-made smoky sauce.",
    id: "food-3",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80",
    name: "Food 3",
    origin: "Sai Gon",
    price: 5,
    rating: 4.9,
  },
];

export const saleOffItems = [
  {
    categoryId: "steak",
    deliveryTime: "30-40 min",
    description:
      "Pan-seared steak served with greens and roasted vegetables in a pepper sauce.",
    discountLabel: "10% OFF",
    id: "sale-1",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80",
    name: "Prime Steak",
    oldPrice: 12,
    origin: "Ha Noi",
    price: 10,
    rating: 4.7,
  },
  {
    categoryId: "salad",
    deliveryTime: "15-25 min",
    description:
      "A crunchy, refreshing salad bowl packed with herbs, cucumber ribbons, and citrus.",
    discountLabel: "15% OFF",
    id: "sale-2",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80",
    name: "Green Bowl",
    oldPrice: 9,
    origin: "Hue",
    price: 7,
    rating: 4.5,
  },
  {
    categoryId: "pasta",
    deliveryTime: "20-30 min",
    description:
      "Creamy truffle pasta with mushrooms, parmesan, and cracked black pepper.",
    discountLabel: "12% OFF",
    id: "sale-3",
    image:
      "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=900&q=80",
    name: "Truffle Pasta",
    oldPrice: 11,
    origin: "Nha Trang",
    price: 9,
    rating: 4.9,
  },
];

export const filterItems = (items, searchQuery, categoryId) => {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return items.filter((item) => {
    const matchesCategory = !categoryId || item.categoryId === categoryId;

    if (!normalizedQuery) {
      return matchesCategory;
    }

    const searchableContent = [
      item.name,
      item.origin,
      item.description,
      item.categoryId,
    ]
      .join(" ")
      .toLowerCase();

    return matchesCategory && searchableContent.includes(normalizedQuery);
  });
};
