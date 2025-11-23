import React from "react";
import { useSelector } from "react-redux";

export default function Profile() {
    const { user } = useSelector((state) => state.auth);

    return (
        <div style={{ padding: 40}}>
            <h2>Thông tin tài khoản</h2>
            <p><b>ID</b> {user.id}</p>
            <p><b>Họ Tên</b>{user.name}</p>
            <p><b>Email</b> {user.email}</p>
        </div>
    );
}