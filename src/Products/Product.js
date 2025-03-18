import React from "react";

function Product(props) {
  return (
    <>
      {props.products.map((product) => {
        return (
          <div key={product.id}>
            <h1>Product Name: {product.name}</h1>
          </div>
        );
      })}
    </>
  );
}

export default Product;
