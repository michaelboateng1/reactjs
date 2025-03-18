import React from "react";

import { products } from "./Products/data";

// ! TODO List app
// import ListItem from "./TODOList/ListItem";

// Exercise
// import Joke from "./Joke/Joke";
import Product from "./Products/Product";

function App() {
  return (
    // TODO List App
    // <div>
    //   <ListItem />
    //   <ListItem />
    //   <ListItem />
    //   <ListItem />
    // </div>

    // ! Joke
    // <div>
    //   <Joke question="1. Some random Question" joke="Some random joke" />
    //   <Joke question="" joke="Some random joke" />
    //   <Joke question="3. Some Question on jokes" joke="Here is the joke" />
    //   <Joke question="4. Joke question" joke="this is the joke :)" />
    // </div>

    // !Product
    <div>
      <Product products={products} />
    </div>
  );
}

export default App;
