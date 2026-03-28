import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import { useInventory } from "./hooks/useInventory";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";

export default function App() {
  const { products, addProduct, updateQuantity, deleteProduct } =
    useInventory();

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-100">
        {/* Navbar */}
        <nav className="bg-white shadow-md">
          <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
            <h1 className="text-xl font-bold text-blue-700">
              ระบบจัดการสต็อกสินค้า
            </h1>
            <div className="flex gap-4">
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg font-medium transition-colors ${
                    isActive
                      ? "bg-blue-600 text-white"
                      : "text-gray-600 hover:bg-gray-100"
                  }`
                }
              >
                Dashboard
              </NavLink>
              <NavLink
                to="/products"
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg font-medium transition-colors ${
                    isActive
                      ? "bg-blue-600 text-white"
                      : "text-gray-600 hover:bg-gray-100"
                  }`
                }
              >
                จัดการสินค้า
              </NavLink>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="max-w-6xl mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Dashboard products={products} />} />
            <Route
              path="/products"
              element={
                <Products
                  products={products}
                  addProduct={addProduct}
                  updateQuantity={updateQuantity}
                  deleteProduct={deleteProduct}
                />
              }
            />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
