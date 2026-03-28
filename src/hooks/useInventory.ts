import { useState } from "react";
import { Product } from "../types/types";

// ข้อมูลตัวอย่างเริ่มต้น
const initialProducts: Product[] = [
  { id: 1, name: "สมุดโน้ต", price: 25, quantity: 50 },
  { id: 2, name: "ปากกาลูกลื่น", price: 12, quantity: 100 },
  { id: 3, name: "ยางลบ", price: 5, quantity: 0 },
  { id: 4, name: "ไม้บรรทัด", price: 15, quantity: 30 },
];

export function useInventory() {
  const [products, setProducts] = useState<Product[]>(initialProducts);

  // เพิ่มสินค้าใหม่
  const addProduct = (name: string, price: number, quantity: number) => {
    const newProduct: Product = {
      id: Date.now(),
      name,
      price,
      quantity,
    };
    setProducts((prev) => [...prev, newProduct]);
  };

  // เพิ่มจำนวนสต็อก (+1)
  const updateQuantity = (id: number, amount: number) => {
    setProducts((prev) =>
      prev.map((product) =>
        product.id === id
          ? { ...product, quantity: Math.max(0, product.quantity + amount) }
          : product
      )
    );
  };

  // ลบสินค้าออกจากระบบ
  const deleteProduct = (id: number) => {
    setProducts((prev) => prev.filter((product) => product.id !== id));
  };

  return { products, addProduct, updateQuantity, deleteProduct };
}
