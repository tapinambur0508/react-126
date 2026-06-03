import axios from "axios";

interface Order {
  id: number;
  price: number;
  status: string;
}

// async function fetchOrders(): Promise<Order[]> {
//   const response = await fetch("http://localhost:8080/api/orders");
//   const data = await response.json();

//   return data as Order[];
// }

async function fetchOrders(): Promise<Order[]> {
  const { data } = await axios.get<Order[]>("http://localhost:8080/api/orders");

  return data;
}

fetchOrders().then((orders) => orders.forEach((order) => console.log(order)));
