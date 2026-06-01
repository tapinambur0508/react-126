/**
 * - Типізація масивів: тип[] та Array<тип>
 * - Підказки методів та властивостей
 * - Типізація масиву об'єктів
 */
{
  const products: string[] = ["apple", "banana", "orange"];
  products.push(10); // Error
  products.push("lemon");

  products.forEach((product) => product.toUpperCase());
  const array: number[] = products.map((product) => product.length);
}

{
  interface Product {
    title: string;
    price: number;
    isFavorite: boolean;
  }

  const products: Product[] = [
    {
      title: "Apple",
      price: 10,
      isFavorite: true,
    },
    {
      title: "Banana",
      price: 20,
      isFavorite: false,
    },
  ];

  const matrix1: number[][] = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
  ];

  const matrix2: Array<Array<number>> = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
  ];
}
