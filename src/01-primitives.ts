/**
 * - Прості типи: any, number, string, boolean, null, undefined
 * - Явна та неявна типізція. Виведення типів
 */

{
  let username: string;
  username = "davenorton";
  username = 12345; // Error
  username.toUpperCase();
}

{
  let username: string = "mary2003";
  username = false; // Error
}

{
  const age: number = 25;
  age.toUpperCase();
}

{
  let isOnline = true;
  isOnline = "Hello";
}
