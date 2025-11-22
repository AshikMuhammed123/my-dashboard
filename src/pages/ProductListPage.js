
import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setProducts } from "../redux/productSlice";
import axios from "axios";
import { Link } from "react-router-dom";

export default function ProductListPage() {
  const dispatch = useDispatch();
  const { token } = useSelector((state) => state.auth);
  const products = useSelector((state) => state.products);

  useEffect(() => {
    const fetchProducts = async () => {
      const res = await axios.get("https://worksheet-product.mashupstack.com/product", {
        headers: { Authorization: `Bearer ${token}` },
      });
      dispatch(setProducts(res.data));
    };
    if (products.length === 0) fetchProducts();
  }, [dispatch, token, products.length]);

  return (
    <div>
      <h2>Product List</h2>
      <ul>
        {products.map((p) => (
          <li key={p.id}>
            {p.name} - ${p.price}
            <Link to={`/product/${p.id}`}>View</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}