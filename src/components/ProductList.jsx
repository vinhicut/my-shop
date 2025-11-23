import React from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../slices/cartSlice";
import { Link } from "react-router-dom";

const products = [
  { id: 1, name: "Laptop Dell", price: 20000000 },
  { id: 2, name: "Chuột Logitech", price: 500000 },
  { id: 3, name: "Tai nghe Sony", price: 1500000 },
];

export default function ProductList() {
  const dispatch = useDispatch();

  return (
    <div>
      {products.map(p => (
        <div key={p.id} style={{ marginBottom: 10 }}>
          <Link to={`/products/${p.id}`}>
            <b>{p.name}</b>
          </Link>{" "}
          - {p.price.toLocaleString()} đ
          <button 
            onClick={() => dispatch(addToCart(p))} 
            style={{ marginLeft: 10 }}
          >
            Thêm
          </button>
        </div>
      ))}
    </div>
  );
}