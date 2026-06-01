/**
 * - Типізація об'єктів
 * - Використання interface
 * - Опціональні (?) та readonly поля
 */

{
  const student: {
    name: string;
    age: number;
    course: string;
    mark: number;
    group: string;
  } = {
    name: "Vitalii",
    age: 25,
    course: "Bachelor",
    mark: 78.58,
    group: "B123",
  };

  student.name.toUpperCase();
  student.mark.toFixed();
  student.unknown;
}

{
  interface Student {
    readonly name: string;
    age: number;
    course: string;
    mark: number;
    group: string;
    isOnline: boolean;
    promocode?: string;
  }

  interface UpperStudent extends Student {
    role: string;
  }

  const student1: Student = {
    name: "Vitalii",
    age: 25,
    course: "Bachelor",
    mark: 78.58,
    group: "B123",
    isOnline: false,
    promocode: "REACT2026",
  };

  const student2: Student = {
    name: "Mary",
    age: 22,
    course: "Bachelor",
    mark: 88.58,
    group: "B289",
    isOnline: true,
  };

  const student3: UpperStudent = {
    name: "Mary",
    age: 22,
    course: "Bachelor",
    mark: 88.58,
    group: "B289",
    isOnline: true,
    role: "master",
  };

  student2.promocode.length;

  student1.name = "Mark"; // Error
  console.log(student1.name);
  student1.isOnline = true;
}
