import { useState } from "react";

interface ProductFormProps {
  onAddProduct: (name: string, price: number, quantity: number) => void;
}

export default function ProductForm({ onAddProduct }: ProductFormProps) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !price || !quantity) return;
    onAddProduct(name.trim(), Number(price), Number(quantity));
    setName("");
    setPrice("");
    setQuantity("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl shadow-md p-6 mb-6"
    >
      <h3 className="text-lg font-semibold text-gray-700 mb-4">
        เพิ่มสินค้าใหม่
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <input
          type="text"
          placeholder="ชื่อสินค้า"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          required
        />
        <input
          type="number"
          placeholder="ราคา"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          min="0"
          step="0.01"
          className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          required
        />
        <input
          type="number"
          placeholder="จำนวนเริ่มต้น"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          min="0"
          className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          required
        />
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg px-6 py-2 transition-colors"
        >
          เพิ่มสินค้า
        </button>
      </div>
    </form>
  );
}
