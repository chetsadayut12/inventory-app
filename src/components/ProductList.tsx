import { Product } from "../types/types";

interface ProductListProps {
  products: Product[];
  onUpdateQuantity: (id: number, amount: number) => void;
  onDeleteProduct: (id: number) => void;
}

export default function ProductList({
  products,
  onUpdateQuantity,
  onDeleteProduct,
}: ProductListProps) {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden">
      <table className="w-full text-left">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-6 py-3 text-sm font-semibold text-gray-600">#</th>
            <th className="px-6 py-3 text-sm font-semibold text-gray-600">ชื่อสินค้า</th>
            <th className="px-6 py-3 text-sm font-semibold text-gray-600">ราคา</th>
            <th className="px-6 py-3 text-sm font-semibold text-gray-600">จำนวนสต็อก</th>
            <th className="px-6 py-3 text-sm font-semibold text-gray-600">จัดการ</th>
          </tr>
        </thead>
        <tbody>
          {products.length === 0 ? (
            <tr>
              <td colSpan={5} className="px-6 py-8 text-center text-gray-400">
                ไม่พบสินค้า
              </td>
            </tr>
          ) : (
            products.map((product, index) => (
              <tr
                key={product.id}
                className={`border-t border-gray-100 transition-colors ${
                  product.quantity === 0
                    ? "bg-red-50 text-red-700"
                    : "hover:bg-gray-50"
                }`}
              >
                <td className="px-6 py-3">{index + 1}</td>
                <td className="px-6 py-3 font-medium">
                  {product.name}
                  {product.quantity === 0 && (
                    <span className="ml-2 inline-block bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
                      สินค้าหมด
                    </span>
                  )}
                </td>
                <td className="px-6 py-3">
                  {product.price.toLocaleString()} บาท
                </td>
                <td className="px-6 py-3 font-semibold">{product.quantity}</td>
                <td className="px-6 py-3">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onUpdateQuantity(product.id, 1)}
                      className="bg-green-500 hover:bg-green-600 text-white text-sm font-bold w-8 h-8 rounded-lg transition-colors"
                      title="เพิ่มสต็อก 1"
                    >
                      +
                    </button>
                    <button
                      onClick={() => onUpdateQuantity(product.id, -1)}
                      disabled={product.quantity === 0}
                      className="bg-yellow-500 hover:bg-yellow-600 text-white text-sm font-bold w-8 h-8 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      title="ลดสต็อก 1"
                    >
                      -
                    </button>
                    <button
                      onClick={() => onDeleteProduct(product.id)}
                      className="bg-red-500 hover:bg-red-600 text-white text-sm font-semibold px-3 h-8 rounded-lg transition-colors"
                      title="ลบสินค้า"
                    >
                      ลบ
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
