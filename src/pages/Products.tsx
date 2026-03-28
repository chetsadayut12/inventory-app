import { useState } from "react";
import { Product } from "../types/types";
import ProductForm from "../components/ProductForm";
import ProductList from "../components/ProductList";
import SearchBar from "../components/SearchBar";

interface ProductsProps {
  products: Product[];
  addProduct: (name: string, price: number, quantity: number) => void;
  updateQuantity: (id: number, amount: number) => void;
  deleteProduct: (id: number) => void;
}

export default function Products({
  products,
  addProduct,
  updateQuantity,
  deleteProduct,
}: ProductsProps) {
  const [searchTerm, setSearchTerm] = useState("");

  // กรองสินค้าตามชื่อ (Real-time filter)
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">จัดการสินค้า</h2>

      <ProductForm onAddProduct={addProduct} />

      <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />

      <ProductList
        products={filteredProducts}
        onUpdateQuantity={updateQuantity}
        onDeleteProduct={deleteProduct}
      />
    </div>
  );
}
