import React, { useState, useEffect, useCallback } from "react";
import {
  Package,
  ShoppingBag,
  TrendingUp,
  AlertTriangle,
  ArrowRight,
  Plus,
  RefreshCw,
  Star,
  Layers,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { MetricCard } from "../components/MetricCard.jsx";
import apiService from "../services/apiService.js";

export const Dashboard = ({
  onNavigate,
  onViewProduct,
  onViewOrder,
}) => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchStats = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await apiService.getDashboardStats();
      setStats(data);
    } catch (err) {
      setError(err.message || "Failed to load dashboard metrics.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  if (loading) {
    return (
      <div id="dashboard-loading" className="py-24 flex flex-col items-center justify-center space-y-3">
        <div className="w-8 h-8 border-3 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-xs font-semibold text-slate-500">Loading store analytics and metrics...</p>
      </div>
    );
  }

  if (error || !stats) {
    return (
      <div id="dashboard-error" className="py-16 text-center bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
        <div className="inline-flex p-3.5 rounded-xl bg-rose-50 text-rose-600 border border-rose-100 mb-3">
          <AlertTriangle className="w-6 h-6" />
        </div>
        <h3 className="text-base font-bold text-slate-900">Dashboard failed to load</h3>
        <p className="text-xs text-slate-500 mt-1 mb-5">{error || "Unknown server response."}</p>
        <button
          onClick={fetchStats}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs transition-colors shadow-xs"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Retry Connection</span>
        </button>
      </div>
    );
  }

  return (
    <div id="dashboard-view" className="space-y-6 animate-in fade-in duration-300">
      {/* Top Banner / Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Store Performance Overview
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Real-time analytics synced across products catalog and order fulfillment.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            id="quick-add-product-btn"
            onClick={() => onNavigate("add-product")}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs transition-all shadow-xs"
          >
            <Plus className="w-4 h-4" />
            <span>Add Product</span>
          </button>
        </div>
      </div>

      {/* KPI Cards (4 Metrics) */}
      <div id="dashboard-metrics-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          id="metric-total-products"
          title="Total Products"
          value={stats.totalProducts}
          subtitle="Catalog stock items"
          icon={Package}
          variant="primary"
          onClick={() => onNavigate("products")}
        />

        <MetricCard
          id="metric-total-orders"
          title="Total Orders"
          value={stats.totalOrders}
          subtitle="Customer transactions"
          icon={ShoppingBag}
          variant="emerald"
          onClick={() => onNavigate("orders")}
        />

        <MetricCard
          id="metric-total-revenue"
          title="Total Revenue"
          value={`₹${stats.totalRevenue.toLocaleString()}`}
          subtitle="Gross completed orders"
          icon={TrendingUp}
          variant="violet"
          onClick={() => onNavigate("orders")}
        />

        <MetricCard
          id="metric-out-of-stock"
          title="Out of Stock"
          value={stats.outOfStockCount}
          subtitle={`${stats.lowStockCount} items currently low`}
          icon={AlertTriangle}
          variant={stats.outOfStockCount > 0 ? "rose" : "amber"}
          onClick={() => onNavigate("products", { stockFilter: "out-of-stock" })}
        />
      </div>

      {/* Visual Analytics Row: Chart + Top Products */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Category Breakdown & Distribution Chart (7 cols) */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Layers className="w-4 h-4 text-indigo-600" />
                Category Inventory Distribution
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Product SKU count & valuation per department
              </p>
            </div>
            <span className="text-[11px] font-semibold px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 border border-slate-200">
              {stats.categoryStats.length} Categories
            </span>
          </div>

          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={stats.categoryStats}
                margin={{ top: 10, right: 10, left: -20, bottom: 20 }}
              >
                <XAxis
                  dataKey="category"
                  stroke="#94a3b8"
                  fontSize={11}
                  tickLine={false}
                  interval={0}
                  angle={-15}
                  textAnchor="end"
                />
                <YAxis
                  stroke="#94a3b8"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#ffffff",
                    borderColor: "#e2e8f0",
                    borderRadius: "8px",
                    boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
                    fontSize: "12px",
                    color: "#0f172a",
                  }}
                  cursor={{ fill: "rgba(99, 102, 241, 0.04)" }}
                />
                <Bar dataKey="count" name="SKUs" fill="#6366f1" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top 5 Products List (5 cols) */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-xs flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Star className="w-4 h-4 text-amber-500" />
                Top Performing Products
              </h3>
              <button
                onClick={() => onNavigate("products")}
                className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
              >
                All <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="divide-y divide-slate-100 mt-2">
              {stats.top5Products.map((p, idx) => (
                <div
                  key={p.id}
                  id={`top-product-item-${p.id}`}
                  onClick={() => onViewProduct(p)}
                  className="py-3 flex items-center justify-between gap-3 group cursor-pointer hover:bg-slate-50 px-2 rounded-lg transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold text-slate-400 w-4">
                      0{idx + 1}
                    </span>
                    <div className="w-9 h-9 rounded-lg bg-slate-100 border border-slate-200 overflow-hidden shrink-0">
                      <img
                        src={p.image}
                        alt={p.name}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900 group-hover:text-indigo-600 transition-colors line-clamp-1">
                        {p.name}
                      </p>
                      <span className="text-[11px] text-slate-500">
                        {p.category} • {p.stock} in stock
                      </span>
                    </div>
                  </div>

                  <div className="text-right whitespace-nowrap">
                    <p className="text-xs font-mono font-bold text-slate-900">
                      ₹{p.price.toLocaleString()}
                    </p>
                    <span className="text-[10px] font-mono font-semibold text-emerald-600">
                      {p.unitsSold > 0 ? `${p.unitsSold} sold` : `★ ${p.rating}`}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100">
            <button
              onClick={() => onNavigate("products")}
              className="w-full py-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 hover:text-slate-900 transition-colors text-center"
            >
              Browse Complete Catalog ({stats.totalProducts} Items)
            </button>
          </div>
        </div>
      </div>

      {/* Recent Orders Preview */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 text-indigo-600" />
              Recent Orders Log
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Latest transactions placed and their current fulfillment status
            </p>
          </div>
          <button
            onClick={() => onNavigate("orders")}
            className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
          >
            <span>View All Orders</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="overflow-x-auto rounded-lg border border-slate-200">
          <table className="w-full text-left text-xs text-slate-700 border-collapse">
            <thead className="bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-500 border-b border-slate-200">
              <tr>
                <th className="py-2.5 pl-4 pr-2">ORDER ID</th>
                <th className="px-3 py-2.5">CUSTOMER</th>
                <th className="px-3 py-2.5">DATE</th>
                <th className="px-3 py-2.5">STATUS</th>
                <th className="px-3 py-2.5 text-right">TOTAL</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {stats.recentOrders.map((order) => (
                <tr
                  key={order.id}
                  id={`recent-order-row-${order.id}`}
                  onClick={() => onViewOrder(order)}
                  className="hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <td className="py-3 pl-4 pr-2 font-mono font-bold text-slate-900">
                    #{order.id}
                  </td>
                  <td className="px-3 py-3 font-semibold text-slate-900">
                    {order.customer}
                  </td>
                  <td className="px-3 py-3 font-mono text-slate-500 text-xs">
                    {order.date}
                  </td>
                  <td className="px-3 py-3">
                    <span
                      className={`inline-block text-[11px] font-semibold px-2.5 py-0.5 rounded-md border ${
                        order.status === "Delivered"
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                          : order.status === "Shipped"
                          ? "bg-sky-50 text-sky-700 border-sky-200"
                          : order.status === "Cancelled"
                          ? "bg-rose-50 text-rose-700 border-rose-200"
                          : "bg-amber-50 text-amber-700 border-amber-200"
                      }`}
                    >
                      {order.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="px-3 py-3 text-right font-mono font-bold text-slate-900">
                    ₹{order.total.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
