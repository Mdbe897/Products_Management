import { useEffect, useState } from "react";
import { getProducts, deleteProduct } from "../api/productApi";
import { Link } from "react-router-dom";

function Home() {
  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    const { data } = await getProducts();
    setProducts(data);
    console.log(data)
  };

  const handleDelete = async (id) => {
    await deleteProduct(id);
    fetchProducts();
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div>
      <h1>Products</h1>
      <Link to="/create">Create Product</Link>


      {products.map((p) => (
        <div key={p._id}>
          <h3>{p.name}</h3>

          <img
            src={p.image || "https://via.placeholder.com/150"}
            alt={p.name}
            style={{ width: "150px", height: "150px", objectFit: "cover" }}
          />

          <p>${p.price}</p>

          <Link to={`/product/${p._id}`}>View</Link>
          <Link to={`/edit/${p._id}`}>Edit</Link>
          <button onClick={() => handleDelete(p._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default Home;
