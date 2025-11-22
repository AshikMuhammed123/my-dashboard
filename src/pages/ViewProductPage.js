
import React from "react";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";

export default function ViewProductPage() {
  const { id } = useParams();
  const product = useSelector((state) =>
    state.products.find((p) => p.id === id)
  );

  if (!product) return <p>Product not found</p>;

  return (
    <div>
      <h2>{product.name}</h2>
      <p>{product.description}</p>
      <p>Price: ${product.price}</p>
      <p>Quantity: {product.quantity}</p>
    </div>
  );
}