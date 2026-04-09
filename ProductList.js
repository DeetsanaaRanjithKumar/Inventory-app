import { useEffect, useState } from "react";
import { getProducts } from "../services/productService";
import ProductItem from "./ProductItem";
import "../styles/Product.css";

export default function ProductList({ search, filter }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    getProducts().then(setProducts);
  }, []);

  const filteredProducts = products.filter((p) => {
    if (filter === "low") return p.qty < 5;
    return p.name.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <div className="grid">
      {filteredProducts.map((p) => (
        <ProductItem key={p.id} product={p} />
      ))}
    </div>
  );
}