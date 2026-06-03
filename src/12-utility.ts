interface Order {
  id: number;
  price: number;
  status: string;
  customerId: string;
}

const order: Partial<Order> = {
  id: 1,
  price: 100,
  status: "Active",
  customerId: "327d8e93-881f-4672-99b5-3b04725c706c",
};

const shortOrder: Pick<Order, "id" | "status"> = {
  id: 1,
  status: "Active",
};

type CatName = "miffy" | "boris" | "mordred";

interface CatInfo {
  age: number;
  breed: string;
}

const cats: Record<CatName, CatInfo> = {
  miffy: { age: 10, breed: "Persian" },
  boris: { age: 5, breed: "Maine Coon" },
  mordred: { age: 16, breed: "British Shorthair" },
};

cats.boris;
