import React from "react";

function Joke(prop) {
  return (
    <>
      {prop.question && <p>Ouestion: {prop.question}</p>}
      <p>Joke: {prop.joke}</p>
    </>
  );
}

export default Joke;
