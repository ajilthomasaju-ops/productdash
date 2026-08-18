import React from "react";
import {
  LayoutDashboard,
  Package,
  PlusCircle,
  ShoppingBag,
  RotateCcw,
  Store,
  AlertTriangle,
  Layers,
} from "lucide-react";

export const Navbar = ({
  currentTab,
  onSelectTab,
  productCount,
  orderCount,
  outOfStockCount,
  onResetData,
  isResetting,
}) => {
  const navItems = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: LayoutDashboard,
      badge: null,
    },
    {
      id: "products",
      label: "Catalog",
      icon: Package,
      badge: productCount,
      badgeColor: "bg-slate-100 text-slate-700 font-semibold",
    },
    {
      id: "add-product",
      label: "Add Product",
      icon: PlusCircle,
      badge: null,
    },
    {
      id: "orders",
      label: "Orders",
      icon: ShoppingBag,
      badge: orderCount,
      badgeColor: "bg-slate-100 text-slate-700 font-semibold",
    },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo & Title */}
          <div
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => onSelectTab("dashboard")}
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-violet-500 flex items-center justify-center text-white shadow-sm shadow-indigo-200 group-hover:scale-105 transition-transform duration-200">
              <Store className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-base tracking-tight text-slate-900 group-hover:text-indigo-600 transition-colors">
                  NexusCommerce
                </span>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-100">
                  LIVE REST
                </span>
              </div>
              <p className="text-[11px] text-slate-500 hidden sm:block">
                Inventory & Order Operations Engine
              </p>
            </div>
          </div>

          {/* Center Navigation Tabs */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-100/90 p-1 rounded-xl border border-slate-200/80">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-tab-${item.id}`}
                  onClick={() => onSelectTab(item.id)}
                  className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 ${
                    isActive
                      ? "bg-white text-indigo-600 shadow-xs border border-slate-200/60"
                      : "text-slate-600 hover:text-slate-900 hover:bg-white/60"
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? "text-indigo-600" : "text-slate-400"}`} />
                  <span>{item.label}</span>
                  {item.badge !== null && item.badge !== undefined && (
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono transition-colors ${
                        isActive
                          ? "bg-indigo-50 text-indigo-700 font-bold border border-indigo-100"
                          : item.badgeColor || "bg-slate-200 text-slate-600"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action: Out-of-Stock Alert & Reset Data Button */}
          <div className="flex items-center gap-2.5">
            {outOfStockCount > 0 && (
              <button
                id="navbar-out-of-stock-indicator"
                onClick={() => onSelectTab("products", { stockFilter: "out-of-stock" })}
                className="hidden lg:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 hover:bg-rose-100 text-xs font-semibold transition-colors"
                title={`${outOfStockCount} items out of stock. Click to inspect.`}
              >
                <AlertTriangle className="w-3.5 h-3.5 text-rose-500" />
                <span>{outOfStockCount} Out of Stock</span>
              </button>
            )}

            <button
              id="reset-database-btn"
              onClick={onResetData}
              disabled={isResetting}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 hover:text-slate-900 text-xs font-medium shadow-xs transition-all disabled:opacity-50"
              title="Reset mock catalog and orders to initial sample state"
            >
              <RotateCcw className={`w-3.5 h-3.5 text-slate-500 ${isResetting ? "animate-spin text-indigo-600" : ""}`} />
              <span className="hidden sm:inline">
                {isResetting ? "Resetting..." : "Reset Data"}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Sub-Navigation Bar */}
        <div className="flex md:hidden items-center justify-around py-2 border-t border-slate-100 overflow-x-auto gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                id={`mobile-nav-tab-${item.id}`}
                onClick={() => onSelectTab(item.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  isActive
                    ? "bg-indigo-50 text-indigo-700 font-bold border border-indigo-100"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
                {item.badge !== null && item.badge !== undefined && (
                  <span
                    className={`text-[9px] px-1.5 py-0.2 rounded-full font-mono ${
                      isActive ? "bg-indigo-600 text-white" : "bg-slate-200 text-slate-600"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
