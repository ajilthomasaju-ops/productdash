import React from "react";
import { X, ShoppingBag, User, Package, CheckCircle2, Clock, Truck, XCircle, AlertCircle } from "lucide-react";

export const OrderDetailsModal = ({
  order,
  isOpen,
  onClose,
  onStatusChange,
}) => {
  if (!isOpen || !order) return null;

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

  const statusConfig = getStatusBadge(order.status);
  const StatusIcon = statusConfig.icon;

  const STATUS_OPTIONS = ["Processing", "Shipped", "Delivered", "Cancelled", "Pending"];

  return (
    <div
      id="order-details-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        id="order-details-modal-content"
        className="bg-white border border-slate-200 rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-100 bg-slate-50/60">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600 border border-indigo-100">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Order #{order.id}</h3>
              <span className="text-xs text-slate-500 font-medium">Placed on {order.date}</span>
            </div>
          </div>
          <button
            id="close-order-details-btn"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 space-y-4">
          {/* Top Status & Customer Summary */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-100">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                <User className="w-3.5 h-3.5" />
                CUSTOMER
              </div>
              <p className="text-sm font-bold text-slate-900">{order.customer}</p>
              {order.email && <p className="text-xs text-slate-500 mt-0.5">{order.email}</p>}
            </div>

            <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-100">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                <StatusIcon className="w-3.5 h-3.5" />
                STATUS
              </div>
              <div className="flex items-center gap-2 mt-0.5">
                <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-md border ${statusConfig.bg}`}>
                  <StatusIcon className="w-3.5 h-3.5" />
                  {order.status.toUpperCase()}
                </span>
              </div>
            </div>
          </div>

          {/* Quick Status Update Selector */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
              Update Order Status
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {STATUS_OPTIONS.map((status) => {
                const isSelected = order.status === status;
                return (
                  <button
                    key={status}
                    type="button"
                    id={`status-btn-${status.toLowerCase()}`}
                    onClick={() => onStatusChange(order.id, status)}
                    className={`px-3 py-2 rounded-lg text-xs font-semibold border transition-all ${
                      isSelected
                        ? "bg-indigo-600 border-indigo-600 text-white shadow-xs"
                        : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    }`}
                  >
                    {status}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Order Items Breakdown */}
          <div>
            <h4 className="text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2 flex items-center justify-between">
              <span>Items Breakdown ({order.items} Items)</span>
            </h4>
            <div className="bg-white rounded-xl border border-slate-200 divide-y divide-slate-100 overflow-hidden shadow-2xs">
              {order.itemsDetail && order.itemsDetail.length > 0 ? (
                order.itemsDetail.map((item, idx) => (
                  <div key={idx} className="p-3 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-500">
                        <Package className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900">{item.productName}</p>
                        <p className="text-[11px] text-slate-500">
                          Qty: {item.quantity} × ₹{item.price.toLocaleString()}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono font-bold text-slate-900">
                      ₹{(item.quantity * item.price).toLocaleString()}
                    </span>
                  </div>
                ))
              ) : (
                <div className="p-3.5 text-center text-xs text-slate-500">
                  Standard items shipment ({order.items} total units)
                </div>
              )}
            </div>
          </div>

          {/* Total Summary */}
          <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-100 flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-600 uppercase">Total Amount</span>
            <span className="text-xl font-mono font-bold text-slate-900">
              ₹{order.total.toLocaleString()}
            </span>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-3.5 border-t border-slate-100 bg-slate-50/60 flex justify-end">
          <button
            type="button"
            id="close-order-modal-footer-btn"
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 transition-colors shadow-2xs"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
