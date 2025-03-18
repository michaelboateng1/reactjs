import React from "react";

// ! TODO List app
// import ListItem from "./TODOList/components/ListItem";

// Exercise
import Joke from "./Joke/components/Joke";

function App() {
  return (
    // TODO List App
    // <div>
    //   <ListItem />
    //   <ListItem />
    //   <ListItem />
    //   <ListItem />
    // </div>

    <div>
      <Joke question="1. Some random Question" joke="Some random joke" />
      <Joke question="" joke="Some random joke" />
      <Joke question="3. Some Question on jokes" joke="Here is the joke" />
      <Joke question="4. Joke question" joke="this is the joke :)" />
    </div>
  );
}

export default App;
