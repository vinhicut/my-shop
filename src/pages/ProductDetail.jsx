import React from "react";
import { useParams } from "react-router-dom";

export default function ProductDetail() {
    const { id } = useParams();
    return (
        <div>
            <h1> Chi tiết sản phẩm #{id}</h1>
            <p>Đây là trang chi tiết của sản phẩm</p>
        </div>
    );
}