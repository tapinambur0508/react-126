import { useState, useEffect } from "react";
import axios from "axios";

import Timer from "./components/Timer/Timer";
import Sidebar from "./components/Sidebar/Sidebar";

import type { Character } from "./types/character";

function App() {
  const [character, setCharacter] = useState<Character | null>(null);
  const [counter, setCounter] = useState<number>(() => {
    const value = localStorage.getItem("myCounter");

    if (value === null) {
      return 1;
    }

    return JSON.parse(value) as number;
  });
  const [entity, setEntity] = useState<string>("people");
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);

  // useEffect(() => {
  //   async function fetchCharacter() {
  //     try {
  //       const { data } = await axios.get<Character>(`https://swapi.info/api/people/1`)
  //       setCharacter(data);
  //     } catch (error) {
  //       console.error(error)
  //     }
  //   }

  //   fetchCharacter();
  // }, []);

  useEffect(() => {
    async function fetchCharacter() {
      try {
        const { data } = await axios.get<Character>(
          `https://swapi.info/api/${entity}/${counter}`,
        );
        setCharacter(data);
      } catch (error) {
        console.error(error);
      }
    }

    fetchCharacter();
  }, [entity, counter]);

  useEffect(() => {
    localStorage.setItem("myCounter", JSON.stringify(counter));
  }, [counter]);

  const handleCounterDecrement = () => {
    setCounter((prevCounter) =>
      prevCounter > 1 ? prevCounter - 1 : prevCounter,
    );
  };

  const handleCounterIncrement = () => {
    setCounter((prevCounter) => prevCounter + 1);
  };

  const handleSelectChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    setEntity(event.target.value);
  };

  return (
    <>
      <h1>Effects</h1>

      <button onClick={handleCounterDecrement}>-</button>
      <button onClick={handleCounterIncrement}>+</button>
      <select value={entity} onChange={handleSelectChange}>
        <option value="films">films</option>
        <option value="people">people</option>
        <option value="planets">planets</option>
        <option value="species">species</option>
        <option value="vehicles">vehicles</option>
        <option value="starships">starships</option>
      </select>

      <h3>
        Entity: {entity}; Counter: {counter}
      </h3>

      <pre>{JSON.stringify(character, null, 2)}</pre>

      <Timer />

      <button onClick={() => setIsSidebarOpen(true)}>Open Sidebar</button>

      {isSidebarOpen && (
        <Sidebar onClose={() => setIsSidebarOpen(false)}>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere
            voluptatum culpa modi? Quaerat repellat sit error officia dolore?
            Suscipit nisi aliquam voluptates accusamus repellat illo expedita
            necessitatibus laudantium animi quo?
          </p>
        </Sidebar>
      )}
    </>
  );
}

export default App;
