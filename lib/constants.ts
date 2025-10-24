export type MenuItemType = {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  calories?: number;
  protein?: number;
  carbs?: number;
  fats?: number;
};

export const menuItems: MenuItemType[] = [
  {
    id: "1",
    name: "Beef Rice Bowl",
    description: "Tender beef with steamed rice and seasonal veggies",
    price: 8.99,
    image: "/beef-bowl.jpg",
    calories: 650,
    protein: 45,
    carbs: 70,
    fats: 18,
  },
  {
    id: "2",
    name: "Chicken Rice Bowl",
    description: "Grilled chicken with steamed rice and veggies",
    price: 7.99,
    image: "/chicken-bowl.jpg",
    calories: 550,
    protein: 40,
    carbs: 65,
    fats: 12,
  },
  {
    id: "3",
    name: "Spicy Tofu Bowl",
    description: "Spicy tofu with steamed rice and mixed veggies",
    price: 7.49,
    image: "/tofu-bowl.jpg",
    calories: 500,
    protein: 25,
    carbs: 60,
    fats: 10,
  },
  {
    id: "4",
    name: "Salmon Rice Bowl",
    description: "Grilled salmon with steamed rice and avocado",
    price: 9.99,
    image: "/salmon-bowl.jpg",
    calories: 700,
    protein: 40,
    carbs: 75,
    fats: 22,
  },
  {
    id: "5",
    name: "Veggie Rice Bowl",
    description: "Assorted veggies with steamed rice and tofu",
    price: 6.99,
    image: "/veggie-bowl.jpg",
    calories: 450,
    protein: 20,
    carbs: 70,
    fats: 8,
  },
];

export const pickupSlots = [
  "12:00 - 12:15",
  "12:15 - 12:30",
  "12:30 - 12:45",
  "12:45 - 13:00",
  "13:00 - 13:15",
  "13:15 - 13:30",
  "13:30 - 13:45",
  "14:00 - 14:15",
  "14:15 - 14:30",
];

// Mock user data for checkout
export const mockUser = {
  name: "John Doe",
  phone: "98765432",
};

// Mock order data for confirmation page
export const mockOrder = {
  id: "ORD12345",
  items: [
    { id: "1", name: "Beef Rice Bowl", quantity: 2, price: 8.99 },
    { id: "2", name: "Chicken Rice Bowl", quantity: 1, price: 7.99 },
  ],
  pickupSlot: "12:30 - 12:45",
  total: 25.97,
  discount: 5.20,
  finalTotal: 20.77,
};
