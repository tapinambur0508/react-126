// import CatInfo from "./components/CatInfo/CatInfo";

// const CATS = [
//   // {
//   //   id: 1,
//   //   title: "Mr. Cat",
//   //   age: 10,
//   //   isAvailable: true
//   // },
//   // {
//   //   id: 2,
//   //   title: "Mr. Whiskerson",
//   //   age: 25,
//   //   isAvailable: true
//   // }
// ]

// function App() {
//   // return (
//   //   <>
//   //     <CatInfo title="Mr. Cat" isAvailable={false} />
//   //     <CatInfo isAvailable title="Mr. Whiskerson" /> {/* <CatInfo isAvailable={true} title="Mr. Whiskerson" /> */}
//   //     <CatInfo isAvailable title="Mr. Whiskerson" age={25} />
//   //   </>
//   // )

//   // return (
//   //   <div>
//   //     {CATS.length > 0 ? CATS.map(cat => <CatInfo key={cat.id} title={cat.title} age={cat.age} isAvailable={cat.isAvailable} />) : <p>There are not cats</p>}
//   //   </div>
//   // )

//   if (CATS.length === 0) {
//     return <p>There are not cats</p>
//   }

//   return CATS.map(cat => <CatInfo key={cat.id} title={cat.title} age={cat.age} isAvailable={cat.isAvailable} />)
// }

// export default App;

import { useState } from "react";

import ClickButton from "./components/ClickButton/ClickButton";

function App() {
  const [counter, setCounter] = useState<number>(0);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  const handleIncrement = () => {
    console.log("Increment");
    // setCounter(counter + 1);
    // setCounter(counter + 1);
    // setCounter(counter + 1);
    // setCounter(counter + 1);
    // setCounter(counter + 1);
    setCounter((prevCounter) => prevCounter + 1);
    // setCounter((prevCounter) => prevCounter + 1);
    // setCounter((prevCounter) => prevCounter + 1);
    // setCounter((prevCounter) => prevCounter + 1);
    // setCounter((prevCounter) => prevCounter + 1);
    console.log(counter);
  };

  const handleDecrement = () => {
    console.log("Decrement");
    setCounter((prevCounter) => prevCounter - 1);
    console.log(counter);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
  };

  console.log(counter);

  return (
    <>
      <ClickButton color="red" onClick={handleDecrement}>
        -
      </ClickButton>
      <span>{counter}</span>
      <ClickButton color="green" onClick={handleIncrement}>
        +
      </ClickButton>
    </>
  );
}

export default App;
