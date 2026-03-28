import { Product } from "../types/types";

interface DashboardProps {
  products: Product[];
}

export default function Dashboard({ products }: DashboardProps) {
  // คำนวณข้อมูลสรุป
  const totalProducts = products.length;
  const totalValue = products.reduce(
    (sum, product) => sum + product.price * product.quantity,
    0
  );
  const outOfStock = products.filter(
    (product) => product.quantity === 0
  ).length;

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Dashboard - สรุปภาพรวมสต็อกสินค้า
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* จำนวนรายการสินค้าทั้งหมด */}
        <div className="bg-white rounded-2xl shadow-md p-6 border-l-4 border-blue-500">
          <p className="text-sm text-gray-500 mb-1">จำนวนรายการสินค้าทั้งหมด</p>
          <p className="text-3xl font-bold text-blue-600">{totalProducts} รายการ</p>
        </div>

        {/* มูลค่ารวมของสต็อก */}
        <div className="bg-white rounded-2xl shadow-md p-6 border-l-4 border-green-500">
          <p className="text-sm text-gray-500 mb-1">มูลค่ารวมของสต็อก</p>
          <p className="text-3xl font-bold text-green-600">
            {totalValue.toLocaleString()} บาท
          </p>
        </div>

        {/* สินค้าที่ของหมด */}
        <div className="bg-white rounded-2xl shadow-md p-6 border-l-4 border-red-500">
          <p className="text-sm text-gray-500 mb-1">สินค้าที่ของหมด (Out of Stock)</p>
          <p className="text-3xl font-bold text-red-600">{outOfStock} รายการ</p>
        </div>
      </div>

      {/* ตารางสินค้าที่ของหมด */}
      {outOfStock > 0 && (
        <div className="mt-8">
          <h3 className="text-lg font-semibold text-red-600 mb-3">
            สินค้าที่ต้องสั่งเพิ่ม (สต็อก = 0)
          </h3>
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-red-50">
                <tr>
                  <th className="px-6 py-3 text-sm font-semibold text-red-700">ชื่อสินค้า</th>
                  <th className="px-6 py-3 text-sm font-semibold text-red-700">ราคา</th>
                </tr>
              </thead>
              <tbody>
                {products
                  .filter((p) => p.quantity === 0)
                  .map((product) => (
                    <tr key={product.id} className="border-t border-red-100">
                      <td className="px-6 py-3 text-gray-800">{product.name}</td>
                      <td className="px-6 py-3 text-gray-800">
                        {product.price.toLocaleString()} บาท
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
