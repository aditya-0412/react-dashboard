import { menuItems, orders, reservations, salesByDay } from "../data/mockData";

export function fetchMenu() {
  return new Promise((resolve) =>
    setTimeout(() => resolve(menuItems.slice()), 250)
  );
}
export function fetchOrders() {
  return new Promise((resolve) =>
    setTimeout(() => resolve(orders.slice()), 300)
  );
}
export function fetchReservations() {
  return new Promise((resolve) =>
    setTimeout(() => resolve(reservations.slice()), 200)
  );
}
export function fetchSales() {
  return new Promise((resolve) =>
    setTimeout(() => resolve(salesByDay.slice()), 200)
  );
}
