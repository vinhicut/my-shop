import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart } from "../slices/cartSlice";

export default function Cart() {
    const { items, total} = useSelector(state => state.cart);
    const dispatch = useDispatch();

    return (
    <div>
      <h2>Giỏ hàng</h2>

      {items.length === 0 ? (
        <p>Giỏ hàng trống</p>
      ) : (
        items.map(item => (
          <div key={item.id} style={{ marginBottom: 10 }}>
            {item.name} - {item.price.toLocaleString()} đ
            <button
              onClick={() => dispatch(removeFromCart(item.id))}
              style={{ marginLeft: 10 }}
            >
              Xóa
            </button>
          </div>
        ))
      )}

      <h3>Tổng tiền: {total.toLocaleString()} đ</h3>
    </div>
    );
}