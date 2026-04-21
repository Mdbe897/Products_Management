import { useState, useEffect } from "react";
import { createProduct, getProductById, updateProduct } from "../api/productApi";
import { useNavigate, useParams } from "react-router-dom";

function ProductForm() {
  const [form, setForm] = useState({
    name: "",
    price: "",
    description: "",
    image: "",
    countInStock: 0,
  });

  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      getProductById(id).then((res) => setForm(res.data));
    }
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (id) {
      await updateProduct(id, form);
    } else {
      await createProduct(form);
    }

    navigate("/");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" value={form.name} onChange={handleChange} placeholder="Name" />
      <input name="price" value={form.price} onChange={handleChange} placeholder="Price" />
      <input name="image" value={form.image} onChange={handleChange} placeholder="Image URL" />
      <textarea name="description" value={form.description} onChange={handleChange} />
      <input
        name="countInStock"
        value={form.countInStock}
        onChange={handleChange}
        placeholder="Stock"
      />
      <button type="submit">Save</button>
    </form>
  );
}

export default ProductForm;