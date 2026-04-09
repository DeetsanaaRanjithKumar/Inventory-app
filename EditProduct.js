import { useState } from "react";
import { updateProduct } from "../services/productService";

export default function EditProduct({ product, close }) {
  const [name, setName] = useState(product.name);
  const [qty, setQty] = useState(product.qty);
  const [price, setPrice] = useState(product.price);

  const handleUpdate = async () => {
    await updateProduct(product.id, {
      name,
      qty: Number(qty),
      price: Number(price),
    });
    close();
    window.location.reload();
  };

  return (
    <div style={overlay}>
      <div style={modal}>
        <h3>Edit Product</h3>

        <input value={name} onChange={(e) => setName(e.target.value)} />
        <input value={qty} onChange={(e) => setQty(e.target.value)} />
        <input value={price} onChange={(e) => setPrice(e.target.value)} />

        <button onClick={handleUpdate}>Update</button>
        <button onClick={close}>Cancel</button>
      </div>
    </div>
  );
}

const overlay = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  background: "rgba(0,0,0,0.5)",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
};

const modal = {
  background: "#fff",
  padding: "20px",
  borderRadius: "10px",
};