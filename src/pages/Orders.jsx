import React, { useState, useEffect, useMemo, useCallback } from "react";
import {
  ShoppingBag,
  Eye,
  CheckCircle2,
  Clock,
  Truck,
  XCircle,
  AlertCircle,
  TrendingUp,
  RefreshCw,
  Plus,
  X,
} from "lucide-react";
import { SearchBar } from "../components/SearchBar.jsx";
import apiService from "../services/apiService.js";

export const Orders = ({ onViewOrder, showToast }) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filters & Sorting
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortOption, setSortOption] = useState("newest");

  // Create Order Modal state
  const [isAddOrderOpen, setIsAddOrderOpen] = useState(false);
  const [newCustomer, setNewCustomer] = useState("");
  const [newTotal, setNewTotal] = useState("");
  const [newItemsCount, setNewItemsCount] = useState("1");
  const [newStatus, setNewStatus] = useState("Processing");
  const [isSubmittingOrder, setIsSubmittingOrder] = useState(false);

  // Fetch orders from API
  const fetchOrders = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await apiService.getOrders();
      setOrders(data);
    } catch (err) {
      setError(err.message || "Failed to fetch orders from API.");
      showToast("error", "Error", "Could not load orders from API.");
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  // Filtered & Sorted orders
  const filteredOrders = useMemo(() => {
    return orders
      .filter((order) => {
        const matchesSearch =
          searchTerm.trim() === "" ||
          order.customer.toLowerCase().includes(searchTerm.toLowerCase().trim()) ||
          order.id.toString().includes(searchTerm.trim()) ||
          (order.email && order.email.toLowerCase().includes(searchTerm.toLowerCase().trim()));

        const matchesStatus =
          statusFilter === "All" || order.status.toLowerCase() === statusFilter.toLowerCase();

        return matchesSearch && matchesStatus;
      })
      .sort((a, b) => {
        if (sortOption === "newest") {
          return new Date(b.date).getTime() - new Date(a.date).getTime();
        }
        if (sortOption === "oldest") {
          return new Date(a.date).getTime() - new Date(b.date).getTime();
        }
        if (sortOption === "total-high") {
          return b.total - a.total;
        }
        if (sortOption === "total-low") {
          return a.total - b.total;
        }
        return 0;
      });
  }, [orders, searchTerm, statusFilter, sortOption]);

  // Summary Metrics calculations using Array reduce
  const totalRevenue = useMemo(() => {
    return filteredOrders
      .filter((o) => o.status !== "Cancelled")
      .reduce((sum, order) => sum + order.total, 0);
  }, [filteredOrders]);

  const totalItemsSold = useMemo(() => {
    return filteredOrders
      .filter((o) => o.status !== "Cancelled")
      .reduce((sum, order) => sum + order.items, 0);
  }, [filteredOrders]);

  const handleCreateOrder = async (e) => {
    e.preventDefault();
    if (!newCustomer.trim()) {
      showToast("error", "Validation Error", "Customer name is required.");
      return;
    }
    const numTotal = Number(newTotal);
    if (!newTotal || isNaN(numTotal) || numTotal <= 0) {
      showToast("error", "Validation Error", "Please enter a valid positive total amount.");
      return;
    }

    try {
      setIsSubmittingOrder(true);
      const created = await apiService.createOrder({
        customer: newCustomer.trim(),
        total: numTotal,
        items: Number(newItemsCount) || 1,
        status: newStatus,
        email: `${newCustomer.toLowerCase().replace(/\s+/g, ".")}@example.com`,
      });

      setOrders((prev) => [created, ...prev]);
      showToast("success", "Order Created", `Order #${created.id} for ${created.customer} logged.`);
      setIsAddOrderOpen(false);
      setNewCustomer("");
      setNewTotal("");
      setNewItemsCount("1");
    } catch (err) {
      showToast("error", "Failed to create order", err.message || "Unknown error");
    } finally {
      setIsSubmittingOrder(false);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "Delivered":
        return {
          bg: "bg-emerald-50 text-emerald-700 border-emerald-200",
          icon: CheckCircle2,
        };
      case "Shipped":
        return {
          bg: "bg-sky-50 text-sky-700 border-sky-200",
          icon: Truck,
        };
      case "Processing":
        return {
          bg: "bg-amber-50 text-amber-700 border-amber-200",
          icon: Clock,
        };
      case "Cancelled":
        return {
          bg: "bg-rose-50 text-rose-700 border-rose-200",
          icon: XCircle,
        };
      default:
        return {
          bg: "bg-slate-100 text-slate-700 border-slate-200",
          icon: AlertCircle,
        };
    }
  };

  return (
    <div id="orders-page" className="space-y-5 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <ShoppingBag className="w-6 h-6 text-indigo-600" />
            Orders Management
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Track customer orders, fulfillment status, and order totals.
          </p>
        </div>

        <button
          id="create-test-order-btn"
          onClick={() => setIsAddOrderOpen(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs transition-all shadow-xs"
        >
          <Plus className="w-4 h-4" />
          <span>New Order</span>
        </button>
      </div>

      {/* Summary Banner (Display total order amount & items) */}
      <div id="orders-summary-banner" className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-4 flex items-center justify-between shadow-xs">
          <div>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">
              Filtered Orders
            </span>
            <span className="text-2xl font-mono font-bold text-slate-900 mt-1 block">
              {filteredOrders.length}
            </span>
          </div>
          <div className="p-2.5 rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-100">
            <ShoppingBag className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 flex items-center justify-between shadow-xs">
          <div>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">
              Total Order Amount
            </span>
            <span className="text-2xl font-mono font-bold text-slate-900 mt-1 block">
              ₹{totalRevenue.toLocaleString()}
            </span>
          </div>
          <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100">
            <TrendingUp className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 flex items-center justify-between shadow-xs">
          <div>
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">
              Items Ordered
            </span>
            <span className="text-2xl font-mono font-bold text-slate-900 mt-1 block">
              {totalItemsSold}
            </span>
          </div>
          <div className="p-2.5 rounded-xl bg-sky-50 text-sky-600 border border-sky-100">
            <CheckCircle2 className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Search & Filter Controls */}
      <div id="orders-filters-bar" className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          {/* Search by customer / ID (6 cols) */}
          <div className="md:col-span-6">
            <SearchBar
              id="order-search-bar"
              value={searchTerm}
              onChange={setSearchTerm}
              placeholder="Search orders by customer name or Order #..."
            />
          </div>

          {/* Filter by Status (3 cols) */}
          <div className="md:col-span-3">
            <select
              id="order-status-filter-select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-medium text-slate-800 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 shadow-2xs"
            >
              <option value="All">Status: All Statuses</option>
              <option value="Delivered">Delivered</option>
              <option value="Processing">Processing</option>
              <option value="Shipped">Shipped</option>
              <option value="Cancelled">Cancelled</option>
              <option value="Pending">Pending</option>
            </select>
          </div>

          {/* Sort by Date & Total (3 cols) */}
          <div className="md:col-span-3">
            <select
              id="order-sort-select"
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
              className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-medium text-slate-800 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 shadow-2xs"
            >
              <option value="newest">Date: Newest First</option>
              <option value="oldest">Date: Oldest First</option>
              <option value="total-high">Total: High to Low</option>
              <option value="total-low">Total: Low to High</option>
            </select>
          </div>
        </div>
      </div>

      {/* Loading state */}
      {loading && (
        <div id="orders-loading" className="py-20 flex flex-col items-center justify-center space-y-3">
          <div className="w-8 h-8 border-3 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-xs font-semibold text-slate-500">Loading orders from database...</p>
        </div>
      )}

      {/* Error state */}
      {error && !loading && (
        <div id="orders-error" className="py-16 text-center bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
          <div className="inline-flex p-3.5 rounded-xl bg-rose-50 text-rose-600 border border-rose-100 mb-3">
            <AlertCircle className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-slate-900">Failed to load orders</h3>
          <p className="text-xs text-slate-500 mt-1 mb-5">{error}</p>
          <button
            onClick={fetchOrders}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs transition-colors shadow-xs"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Retry</span>
          </button>
        </div>
      )}

      {/* Orders Table */}
      {!loading && !error && filteredOrders.length > 0 && (
        <div id="orders-table-container" className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-xs">
          <table className="w-full text-left text-xs text-slate-700 border-collapse">
            <thead className="bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-500 border-b border-slate-200">
              <tr>
                <th scope="col" className="py-3 pl-4 pr-2">ORDER ID</th>
                <th scope="col" className="px-3 py-3">CUSTOMER</th>
                <th scope="col" className="px-3 py-3">DATE</th>
                <th scope="col" className="px-3 py-3">ITEMS</th>
                <th scope="col" className="px-3 py-3">STATUS</th>
                <th scope="col" className="px-3 py-3">TOTAL AMOUNT</th>
                <th scope="col" className="py-3 pl-2 pr-4 text-right">ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredOrders.map((order) => {
                const statusConfig = getStatusBadge(order.status);
                const StatusIcon = statusConfig.icon;

                return (
                  <tr
                    key={order.id}
                    id={`order-row-${order.id}`}
                    className="hover:bg-slate-50 transition-colors group cursor-pointer"
                    onClick={() => onViewOrder(order)}
                  >
                    {/* Order ID */}
                    <td className="py-3.5 pl-4 pr-2 font-mono font-bold text-slate-900 text-xs">
                      #{order.id}
                    </td>

                    {/* Customer */}
                    <td className="px-3 py-3.5">
                      <span className="font-semibold text-slate-900 block group-hover:text-indigo-600 transition-colors">
                        {order.customer}
                      </span>
                      {order.email && (
                        <span className="text-[11px] text-slate-500 block">{order.email}</span>
                      )}
                    </td>

                    {/* Date */}
                    <td className="px-3 py-3.5 text-xs font-mono text-slate-600 whitespace-nowrap">
                      {order.date}
                    </td>

                    {/* Items */}
                    <td className="px-3 py-3.5 text-xs text-slate-600 whitespace-nowrap">
                      <span className="font-semibold text-slate-900">{order.items}</span> units
                    </td>

                    {/* Status */}
                    <td className="px-3 py-3.5 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-0.5 rounded-md border ${statusConfig.bg}`}
                      >
                        <StatusIcon className="w-3.5 h-3.5" />
                        {order.status}
                      </span>
                    </td>

                    {/* Total */}
                    <td className="px-3 py-3.5 font-mono font-bold text-slate-900 whitespace-nowrap text-xs">
                      ₹{order.total.toLocaleString()}
                    </td>

                    {/* Actions */}
                    <td className="py-3.5 pl-2 pr-4 text-right whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                      <button
                        id={`view-order-btn-${order.id}`}
                        onClick={() => onViewOrder(order)}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 hover:text-slate-900 transition-colors shadow-2xs"
                        title="View Order Details"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Details</span>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && filteredOrders.length === 0 && (
        <div id="orders-empty-state" className="py-16 text-center bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
          <div className="inline-flex p-3.5 rounded-xl bg-slate-100 text-slate-500 mb-3">
            <ShoppingBag className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-slate-900">No orders found</h3>
          <p className="text-xs text-slate-500 mt-1 mb-5 max-w-md mx-auto">
            No orders match the current search query or filter.
          </p>
          <button
            onClick={() => {
              setSearchTerm("");
              setStatusFilter("All");
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset Search & Filters</span>
          </button>
        </div>
      )}

      {/* Add Test Order Modal */}
      {isAddOrderOpen && (
        <div
          id="add-order-modal-overlay"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150"
          onClick={() => setIsAddOrderOpen(false)}
        >
          <div
            id="add-order-modal-content"
            className="bg-white border border-slate-200 rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <ShoppingBag className="w-4 h-4 text-indigo-600" />
                Log New Order
              </h3>
              <button
                onClick={() => setIsAddOrderOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateOrder} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  Customer Name *
                </label>
                <input
                  type="text"
                  required
                  value={newCustomer}
                  onChange={(e) => setNewCustomer(e.target.value)}
                  placeholder="e.g. Alice Walker"
                  className="w-full px-3.5 py-2 bg-white border border-slate-200 rounded-lg text-xs text-slate-900 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all shadow-2xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Total Amount (₹) *
                  </label>
                  <input
                    type="number"
                    required
                    min="1"
                    value={newTotal}
                    onChange={(e) => setNewTotal(e.target.value)}
                    placeholder="3499"
                    className="w-full px-3.5 py-2 bg-white border border-slate-200 rounded-lg text-xs font-mono text-slate-900 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all shadow-2xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                    Items Count
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={newItemsCount}
                    onChange={(e) => setNewItemsCount(e.target.value)}
                    className="w-full px-3.5 py-2 bg-white border border-slate-200 rounded-lg text-xs font-mono text-slate-900 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all shadow-2xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                  Fulfillment Status
                </label>
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value)}
                  className="w-full px-3.5 py-2 bg-white border border-slate-200 rounded-lg text-xs text-slate-900 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all shadow-2xs"
                >
                  <option value="Processing">Processing</option>
                  <option value="Shipped">Shipped</option>
                  <option value="Delivered">Delivered</option>
                  <option value="Pending">Pending</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsAddOrderOpen(false)}
                  className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-600 bg-white border border-slate-200 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmittingOrder}
                  className="px-4 py-2 rounded-lg text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 shadow-xs"
                >
                  {isSubmittingOrder ? "Saving..." : "Create Order"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
