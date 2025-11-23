import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
    return (
        <div>
            <h1>Trang chủ</h1>
            <Link to="/products">Xem danh sách sản phẩm</Link>
        </div>
    );
}