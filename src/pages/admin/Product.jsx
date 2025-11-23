import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    name: "",
    price: "",
    description: "",
    image: null, // file ảnh
  });
  const [preview, setPreview] = useState(null); // preview ảnh trước khi upload

  // Lấy danh sách sản phẩm
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const fetchProducts = async (pageNumber =1) => {
    try {
      const res = await axios.get(`http://localhost:5000/api/products?page=${pageNumber}&limit=10`);
      setProducts(res.data.products);
      setPage(res.data.page);
      setTotalPages(res.data.totalPages);
    } catch (err) {
      console.error(err);
    }
  };

useEffect(() => {
  const fetchData = async () => {
    await fetchProducts(1);
  };
  fetchData();
}, []);
// useEffect(() => {
//   const fetchData = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/products");
//       setProducts(res.data); // chỉ setState sau khi await xong
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   fetchData();
// }, []);

  // Xử lý thêm sản phẩm
  const handleAdd = async () => {
    const data = new FormData();
    data.append("name", form.name);
    data.append("price", form.price);
    data.append("description", form.description);
    if (form.image) data.append("image", form.image);

    try {
      await axios.post("http://localhost:5000/api/products", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      fetchProducts();
      setForm({ name: "", price: "", description: "", image: null });
      setPreview(null);
    } catch (err) {
      console.error(err);
    }
  };

  // Xóa sản phẩm
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/products/${id}`);
      fetchProducts();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Quản lý sản phẩm</h2>

      <h3>Thêm sản phẩm</h3>
      <input
        placeholder="Tên"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />
      <input
        placeholder="Giá"
        type="number"
        value={form.price}
        onChange={(e) => setForm({ ...form, price: e.target.value })}
      />
      <input
        placeholder="Mô tả"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
      />
      <input
        type="file"
        accept="image/*"
        onChange={(e) => {
          const file = e.target.files[0];
          setForm({ ...form, image: file });
          setPreview(file ? URL.createObjectURL(file) : null);
        }}
      />
      {preview && (
        <div>
          <p>Preview:</p>
          <img src={preview} alt="preview" width="120" />
        </div>
      )}
      <button onClick={handleAdd}>Thêm</button>

      <h3>Danh sách sản phẩm</h3>
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Tên</th>
            <th>Giá</th>
            <th>Mô tả</th>
            <th>Ảnh</th>
            <th>Xóa</th>
          </tr>
        </thead>
        <tbody>
          {(Array.isArray(products) ? products : []).map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.name}</td>
              <td>{p.price}</td>
              <td>{p.description}</td>
              <td>
                {p.image ? (
                  <img src={p.image} alt={p.name} width="60" />
                ) : (
                  "Chưa có ảnh"
                )}
              </td>
              <td>
                <button onClick={() => handleDelete(p.id)}>Xóa</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div style={{ marginTop: 20 }}>
  <button
    disabled={page <= 1}
    onClick={() => fetchProducts(page - 1)}
  >
    « Trang trước
  </button>

  <span style={{ margin: "0 10px" }}>
    Trang {page} / {totalPages}
  </span>

  <button
    disabled={page >= totalPages}
    onClick={() => fetchProducts(page + 1)}
  >
    Trang sau »
  </button>
</div>
    </div>
    
  );
}
