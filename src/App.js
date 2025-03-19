import React from "react";

// import { products } from "./Products/data";
// import { todoData } from "./TODOList/todoData";

// ! TODO List app
// import ListItem from "./TODOList/ListItem";

// Exercise
// import Joke from "./Joke/Joke";
// import Product from "./Products/Product";

// Class based components
// import Greeting from "./ClassBasedComponents/Greeting";

// State
// import State from "./State/State";
import Login from "./State/Login";

function App() {
  // ! Products
  // const productsComponents = products.map((product) => <Product product={product} key={product.id} />);

  // ! TODO List
  // const todoComponents = todoData.map((data) => {
  //   return <ListItem data={data} key={data.id} />;
  // });
  return (
    // TODO List App
    // <div>{todoComponents}</div>

    // ! Joke
    // <div>
    //   <Joke question="1. Some random Question" joke="Some random joke" />
    //   <Joke question="" joke="Some random joke" />
    //   <Joke question="3. Some Question on jokes" joke="Here is the joke" />
    //   <Joke question="4. Joke question" joke="this is the joke :)" />
    // </div>

    // !Product
    // <div>{productsComponents}</div>

    // ! Class Based component
    // <Greeting />

    // ! React State
    // <State />
    <Login />
  );
}

export default App;
