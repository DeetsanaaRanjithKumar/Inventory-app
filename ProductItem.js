import { useState } from "react";
import { deleteProduct } from "../services/productService";
import StockAlert from "./StockAlert";
import EditProduct from "./EditProduct";
import "../styles/Product.css";

export default function ProductItem({ product }) {

  // ✅ Hooks FIRST
  const [showEdit, setShowEdit] = useState(false);

  // ✅ Safety check
  if (!product) return null;

  const handleDelete = async () => {
    try {
      await deleteProduct(product.id);
      alert("Deleted successfully");
      window.location.reload();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="card">

      <h4>{product.name}</h4>

      <p>Qty: {product.qty}</p>
      <p className="price">₹{product.price || 0}</p>

      <StockAlert product={product} />

      <button className="btn btn-edit" onClick={() => setShowEdit(true)}>
        Edit
      </button>

      <button className="btn btn-delete" onClick={handleDelete}>
        Delete
      </button>

      {showEdit && (
        <EditProduct
          product={product}
          close={() => setShowEdit(false)}
        />
      )}

      
    </div>
  );
}