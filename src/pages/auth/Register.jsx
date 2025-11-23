import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/api/auth/register", {
        name,
        email,
        password,
      });

      if (res.data.success) {
        alert("Đăng ký thành công!");
        navigate("/login"); // chuyển trang login
      }
    } catch (err) {
      if (err.response) {
        setError(err.response.data.message);
      } else {
        setError("Lỗi kết nối server!");
      }
    }
  };

  return (
    <div style={{ padding: 40 }}>
      <h2>Đăng ký tài khoản</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={handleRegister} style={{ display: "flex", flexDirection: "column", width: 300 }}>
        <input 
          type="text"
          placeholder="Họ tên"
          value={name}
          onChange={e => setName(e.target.value)}
          required
        />

        <input 
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />

        <input 
          type="password"
          placeholder="Mật khẩu"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />

        <button type="submit" style={{ marginTop: 20 }}>Đăng ký</button>
      </form>

      <p style={{ marginTop: 20 }}>
        Đã có tài khoản? <Link to="/login">Đăng nhập</Link>
      </p>
    </div>
  );
}