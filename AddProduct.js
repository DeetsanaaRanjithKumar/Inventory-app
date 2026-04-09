import { useState } from "react";
import { addProduct } from "../services/productService";
import { auth } from "../config/firebase";

export default function AddProduct() {
  const [name, setName] = useState("");
  const [qty, setQty] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState(""); 

  const handleAdd = async () => {
    if (!name || !qty || !price) {
      alert("Please fill all fields");
      return;
    }

    await addProduct({
    name,
    qty: Number(qty),
    price: Number(price),
    image,
    userId: auth.currentUser.uid 
    });


    setName("");
    setQty("");
    setPrice("");
    setImage("");
  };

  return (
    <div className="card" style={{ marginBottom: "20px" }}>
      <h3>Add Product</h3>

      <input
        placeholder="Product Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Quantity"
        value={qty}
        onChange={(e) => setQty(e.target.value)}
      />

      <input
        type="number"
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />

      <button className="btn btn-edit" onClick={handleAdd}>
        Add Product
      </button>
    </div>
  );
}