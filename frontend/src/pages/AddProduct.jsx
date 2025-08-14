import { useState } from "react";
import axios from "axios";

export default function AddProduct() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", name);
    formData.append("price", price);
    formData.append("image", image);

    try {
      await axios.post("http://localhost:5000/api/products", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      alert("✅ Product added successfully!");
      setName("");
      setPrice("");
      setImage(null);
    } catch (err) {
      console.error(err);
      alert("❌ Error adding product");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={name} onChange={e => setName(e.target.value)} placeholder="Name" />
      <input type="number" value={price} onChange={e => setPrice(e.target.value)} placeholder="Price" />
      <input type="file" onChange={e => setImage(e.target.files[0])} />
      <button type="submit">Add</button>
    </form>
  );
}
