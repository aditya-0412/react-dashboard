export const menuItems = [
  {
    id: 1,
    name: "Margherita Pizza",
    category: "Pizza",
    price: 399,
    available: true,
  },
  {
    id: 2,
    name: "Pepperoni Pizza",
    category: "Pizza",
    price: 449,
    available: true,
  },
  {
    id: 3,
    name: "Caesar Salad",
    category: "Salads",
    price: 249,
    available: true,
  },
  {
    id: 4,
    name: "Grilled Salmon",
    category: "Mains",
    price: 699,
    available: false,
  },
  {
    id: 5,
    name: "Masala Dosa",
    category: "Breakfast",
    price: 159,
    available: true,
  },
];

export const orders = [
  {
    id: 101,
    table: 5,
    items: [
      { id: 1, qty: 2 },
      { id: 3, qty: 1 },
    ],
    total: 1147,
    status: "Preparing",
    placedAt: "2025-09-30T12:34:00Z",
  },
  {
    id: 102,
    table: 2,
    items: [{ id: 2, qty: 1 }],
    total: 449,
    status: "Served",
    placedAt: "2025-09-30T12:10:00Z",
  },
  {
    id: 103,
    table: null,
    items: [{ id: 5, qty: 3 }],
    total: 477,
    status: "Pending",
    placedAt: "2025-09-30T12:50:00Z",
  },
];

export const reservations = [
  {
    id: "R-001",
    name: "Asha Raman",
    party: 4,
    time: "2025-10-01T19:00:00Z",
    status: "Confirmed",
  },
  {
    id: "R-002",
    name: "Rahul Singh",
    party: 2,
    time: "2025-10-02T13:00:00Z",
    status: "Pending",
  },
];

export const salesByDay = [
  { day: "Mon", sales: 8200, orders: 32 },
  { day: "Tue", sales: 7600, orders: 28 },
  { day: "Wed", sales: 9800, orders: 40 },
  { day: "Thu", sales: 6400, orders: 24 },
  { day: "Fri", sales: 15000, orders: 64 },
  { day: "Sat", sales: 22000, orders: 92 },
  { day: "Sun", sales: 18000, orders: 72 },
];
