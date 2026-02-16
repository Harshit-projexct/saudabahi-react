import { useEffect, useState } from "react";

export default function Dashboard() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=9")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load dashboard data");
        setLoading(false);
      });
  }, []);

  const totalProducts = products.length;
  const totalStock = products.reduce((acc, p) => acc + p.stock, 0);
  const avgPrice =
    products.length > 0
      ? Math.round(
          products.reduce((acc, p) => acc + p.price, 0) / products.length
        )
      : 0;

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* STATS */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white rounded-2xl border p-6">
          <p className="text-sm text-slate-500">Total Products</p>
          <p className="text-3xl font-bold text-indigo-600">
            {totalProducts}
          </p>
        </div>

        <div className="bg-white rounded-2xl border p-6">
          <p className="text-sm text-slate-500">Total Stock</p>
          <p className="text-3xl font-bold text-green-600">
            {totalStock}
          </p>
        </div>

        <div className="bg-white rounded-2xl border p-6">
          <p className="text-sm text-slate-500">Avg Price</p>
          <p className="text-3xl font-bold text-orange-600">
            ₹ {avgPrice}
          </p>
        </div>
      </div>

      {/* STATES */}
      {loading && (
        <p className="text-center text-indigo-600 font-semibold">
          Loading data...
        </p>
      )}

      {error && (
        <p className="text-center text-red-500 font-semibold">
          {error}
        </p>
      )}

      {!loading && !error && (
        <>
          <h2 className="text-xl font-semibold mb-4">
            Products List
          </h2>

          {/* DESKTOP TABLE */}
          <div className="hidden md:block overflow-x-auto">
            <table className="min-w-full border rounded-xl overflow-hidden">
              <thead className="bg-slate-100">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold">
                    ID
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">
                    Title
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">
                    Category
                  </th>
                  <th className="px-4 py-3 text-left text-sm font-semibold">
                    Price
                  </th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr
                    key={product.id}
                    className="border-t hover:bg-slate-50 transition"
                  >
                    <td className="px-4 py-3">{product.id}</td>
                    <td className="px-4 py-3 font-medium">
                      {product.title}
                    </td>
                    <td className="px-4 py-3">
                      {product.category}
                    </td>
                    <td className="px-4 py-3 font-semibold text-indigo-600">
                      ₹ {product.price}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
         
          <div className="md:hidden space-y-4">
            {products.map((product) => (
              <div
                key={product.id}
                className="bg-white border rounded-xl p-4 shadow-sm"
              >
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-semibold text-slate-800">
                    {product.title}
                  </h3>
                  <span className="text-sm text-slate-400">
                    #{product.id}
                  </span>
                </div>

                <p className="text-sm text-slate-500 mb-2">
                  Category: {product.category}
                </p>

                <p className="font-bold text-indigo-600">
                  ₹ {product.price}
                </p>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
