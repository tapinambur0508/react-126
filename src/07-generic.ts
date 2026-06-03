interface Order {
  id: number;
  price: number;
  status: string;
}

interface Client {
  id: string;
  name: string;
  age: number;
}

interface OrderResponse {
  items: Order[];
  meta: {
    page: number;
    perPage: number;
    totalCount: number;
    hasNext: boolean;
    hasPrevious: boolean;
  };
}

interface ClientResponse {
  items: Client[];
  meta: {
    page: number;
    perPage: number;
    totalCount: number;
    hasNext: boolean;
    hasPrevious: boolean;
  };
}

interface APIResponse<T> {
  items: T[];
  meta: {
    page: number;
    perPage: number;
    totalCount: number;
    hasNext: boolean;
    hasPrevious: boolean;
  };
}

const orders: APIResponse<Order> = {
  items: [{ id: 1, price: 100, status: "Active" }],
  meta: {
    page: 1,
    perPage: 10,
    totalCount: 100,
    hasNext: true,
    hasPrevious: false,
  },
};

const clients: APIResponse<Client> = {
  items: [
    { id: "d6312de1-fc1c-4cc0-9390-bc0006936a58", name: "Dave", age: 18 },
  ],
  meta: {
    page: 1,
    perPage: 10,
    totalCount: 100,
    hasNext: true,
    hasPrevious: false,
  },
};

function getFirstElement<T>(array: T[]): T {
  return array[0];
}

getFirstElement<number>([1, 2, 3, 4]);
getFirstElement<string>(["a", "b", "c", "d"]);
getFirstElement<{ id: number }>([{ id: 1 }, { id: 2 }, { id: 3 }]);
