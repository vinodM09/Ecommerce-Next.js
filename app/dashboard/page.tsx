"use client";

import { useEffect, useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import ThreeDotLoader from "../components/ThreeDotLoader";

interface Product {
  _id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  category: string;
  inventory: number;
  lastUpdated: string;
  image?: string;
}

// Updated thematic colors - lime-400 as primary
const COLORS = ["#a3e635", "#84cc16", "#65a30d", "#4d7c0f", "#3f6212", "#365314"];

export default function DashboardPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  async function getInventory() {
    try {
      const res = await fetch("/api/products", { cache: "no-store" });
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error("Failed to fetch products:", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    getInventory();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="glass rounded-3xl px-12 py-8 animate-scale-in">
          <ThreeDotLoader size="lg" />
        </div>
      </div>
    );
  }

  // derived stats
  const totalProducts = products.length;
  const lowStock = products.filter((p) => p.inventory < 5);
  const totalValue = products.reduce((sum, p) => sum + p.price * p.inventory, 0);

  // category distribution
  const categoryCounts: { name: string; value: number }[] = Object.values(
    products.reduce<Record<string, { name: string; value: number }>>((acc, p) => {
      acc[p.category] = acc[p.category] || { name: p.category, value: 0 };
      acc[p.category].value += 1;
      return acc;
    }, {})
  );

  // inventory trend - top 5 for better chart clarity
  const topStocked = products
    .sort((a, b) => b.inventory - a.inventory)
    .slice(0, 5)
    .map((p) => ({ name: p.name.slice(0, 12), stock: p.inventory }));

  return (
    <div className="min-h-screen px-4 py-8 w-full">
      <div className="max-w-7xl mx-auto space-y-8">

        {/* Summary Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 animate-fade-in">
          <div className="glass rounded-2xl p-6 text-center hover-lift">
            <div className="text-sm text-gray-600 mb-2">Total Products</div>
            <div className="text-4xl font-bold text-gray-900">{totalProducts}</div>
          </div>
          <div className="glass rounded-2xl p-6 text-center hover-lift">
            <div className="text-sm text-gray-600 mb-2">Low Stock Items</div>
            <div className="text-4xl font-bold text-amber-600">{lowStock.length}</div>
          </div>
          <div className="glass rounded-2xl p-6 text-center hover-lift col-span-2 md:col-span-1">
            <div className="text-sm text-gray-600 mb-2">Total Inventory Value</div>
            <div className="text-4xl font-bold text-gray-900">
              ₹{totalValue.toLocaleString()}
            </div>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 animate-fade-in">
          {/* Category Distribution */}
          <div className="glass rounded-2xl p-6">
            <div className="text-xl font-bold mb-4 text-gray-900">Category Breakdown</div>
            <div className="h-72 overflow-hidden">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryCounts}
                    dataKey="value"
                    cx="50%"
                    cy="50%"
                    outerRadius={90}
                    label
                    labelLine={true}
                  >
                    {categoryCounts.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value: number) => [`${value} products`, 'Count']} />
                  <Legend
                    verticalAlign="bottom"
                    height={36}
                    wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }}
                    iconSize={8}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Top Stocked Products */}
          <div className="glass rounded-2xl p-6">
            <div className="text-xl font-bold mb-4 text-gray-900">Top Stocked Products</div>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={topStocked} margin={{ top: 10, right: 10, left: -10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis
                    dataKey="name"
                    tick={{ fontSize: 12 }}
                    angle={-15}
                    textAnchor="end"
                    height={60}
                  />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(255, 255, 255, 0.95)',
                      border: '1px solid #e5e7eb',
                      borderRadius: '8px'
                    }}
                    formatter={(value: number) => [`${value} units`, 'Stock']}
                  />
                  <Bar
                    dataKey="stock"
                    fill="#a3e635"
                    radius={[8, 8, 0, 0]}
                    maxBarSize={60}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Low Stock Alerts - Responsive Table/Cards */}
        <div className="glass rounded-2xl pt-6 pb-6 md:p-6 animate-fade-in overflow-hidden">
          <div className="flex items-center justify-between mb-6 px-6 md:px-0">
            <h2 className="text-xl font-bold text-gray-900">Low Stock Alerts</h2>
            {lowStock.length > 0 && (
              <span className="text-sm text-gray-600">
                {lowStock.length} item{lowStock.length !== 1 ? 's' : ''}
              </span>
            )}
          </div>

          {lowStock.length === 0 ? (
            <p className="text-gray-600 text-sm px-6 md:px-0 pb-6 md:pb-0">All products are sufficiently stocked.</p>
          ) : (
            <>
              {/* Desktop Table View */}
              <div className="hidden md:block">
                <table className="w-full border-collapse text-sm">
                  <thead>
                    <tr className="border-b-2 border-gray-200 text-left">
                      <th className="p-3 text-gray-900 font-bold">Product</th>
                      <th className="p-3 text-gray-900 font-bold">Category</th>
                      <th className="p-3 text-gray-900 font-bold">Inventory</th>
                      <th className="p-3 text-gray-900 font-bold text-right">Last Updated</th>
                    </tr>
                  </thead>
                  <tbody>
                    {lowStock.map((p) => (
                      <tr key={p._id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="p-3">
                          <div className="flex items-center gap-3">
                            {p.image && (
                              <img src={p.image} alt={p.name} className="w-10 h-10 object-cover rounded" />
                            )}
                            <span className="font-medium text-gray-900">{p.name}</span>
                          </div>
                        </td>
                        <td className="p-3 text-gray-600">{p.category}</td>
                        <td className="p-3 text-amber-600 font-semibold">{p.inventory}</td>
                        <td className="p-3 text-gray-600 text-right">{new Date(p.lastUpdated).toLocaleDateString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Card View */}
              <div className="md:hidden overflow-hidden">
                {lowStock.map((p) => (
                  <div key={p._id} className="bg-white border-b border-gray-200 last:border-b-0">
                    <div className="p-3">
                      <div className="flex items-start gap-3">
                        {p.image && (
                          <img
                            src={p.image}
                            alt={p.name}
                            className="w-16 h-16 object-cover rounded-lg flex-shrink-0"
                          />
                        )}
                        <div className="flex-1 min-w-0">
                          <h3 className="font-bold text-gray-900 text-base mb-0.5 line-clamp-1">{p.name}</h3>
                          <p className="text-xs text-gray-600 mb-1">{p.category}</p>
                          <div className="flex gap-3">
                            <div>
                              <p className="text-xs text-gray-500">Stock: <span className="text-amber-600 font-semibold">{p.inventory}</span></p>
                            </div>
                            <div>
                              <p className="text-xs text-gray-500">{new Date(p.lastUpdated).toLocaleDateString()}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}