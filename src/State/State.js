import React from "react";

class State extends React.Component {
  constructor() {
    super();
    this.state = {
      name: "Michael",
      age: "50",
    };
  }
  render() {
    return (
      <>
        <h1>My name is {this.state.name}</h1>
        <h2>I'm {this.state.age} years old</h2>
      </>
    );
  }
}

export default State;
