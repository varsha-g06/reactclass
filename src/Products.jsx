import { useEffect, useState, useContext } from "react";
import API from "./api";
import { ProductContext } from "./ProductContext";
import "./Products.css";

function Products() {
  const [products, setProducts] = useState([]);
  const { addToCart } = useContext(ProductContext);

  useEffect(() => {
    const fetchProducts = async () => {
      const res = await API.get("/products");
      setProducts(res.data);
    };

    fetchProducts();
  }, []);

  return (
    <div className="products-container">
      {products.map((item) => (
        <div key={item._id} className="product-card">
          <h3 className="product-title">{item.name}</h3>
          <p className="product-price">₹ {item.price}</p>

          <button
            className="add-btn"
            onClick={() => addToCart(item)}
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}

export default Products;