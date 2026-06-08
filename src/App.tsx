import CatInfo from "./components/CatInfo/CatInfo";

import CATS from "./cats.json";

const APPLICATION_NAME = "CatStore";

function App() {
  const username1 = "Mary";
  const username2 = "Dave";

  // return <h1>Hello, React</h1>;

  //  return <img />; // <img></img>

  // // React.Fragment
  // return (
  //   <>
  //     <h1>{APPLICATION_NAME}</h1>
  //     <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eum, sunt necessitatibus exercitationem expedita aliquid eligendi obcaecati rerum doloribus placeat delectus. Aliquam cumque est pariatur non sit ratione optio consequuntur. Beatae?</p>
  //     <button>Click me</button>
  //     <p><strong>{username1}</strong> + <strong>{username2}</strong></p>

  //     {false}
  //     {null}
  //     {undefined}
  //   </>
  // )

  console.log(CATS);

  return (
    <>
      {/* <CatInfo />
     <CatInfo />
     <CatInfo />
     <CatInfo />
     <CatInfo />
     <CatInfo /> */}

      {CATS.map((cat) => (
        <CatInfo key={cat.id} cat={cat} />
      ))}
    </>
  );
}

export default App;
