interface Order {
  id: number;
  price: number;
  status: string;
}

function getOrders(): Promise<Order[]> {
  const orders: Order[] = [
    { id: 1, price: 100, status: "Active" },
    { id: 2, price: 150, status: "Pending" },
  ];

  return new Promise((resolve) => {
    resolve(orders);
  });
}

getOrders().then((data) => data.forEach((order) => console.log(order)));
