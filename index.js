import React from "react";
import ReactDOM from "react-dom/client";

function MyInfo() {
  return (
    <div>
      <h1>Michael Boateng</h1>
      <p>Hi, I'm Michael from Ghana and I'm a web developer.</p>
      <ol>
        <li>Sillicon Vally</li>
        <li>New York</li>
        <li>Califonia</li>
      </ol>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<MyInfo />);
