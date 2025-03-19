import React, { Component } from "react";

class Login extends Component {
  constructor() {
    super();
    this.state = {
      isLogedIn: true,
    };
  }
  render() {
    return <h1>You are loged {this.state.isLogedIn ? "in" : "out"}</h1>;
  }
}

export default Login;
