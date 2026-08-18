import React, { useState, useEffect, useCallback } from "react";
import { Navbar } from "./components/Navbar.jsx";
import { ToastContainer } from "./components/Toast.jsx";
import { ProductDetailsModal } from "./components/ProductDetailsModal.jsx";
import { OrderDetailsModal } from "./components/OrderDetailsModal.jsx";
import { Dashboard } from "./pages/Dashboard.jsx";
import { Products } from "./pages/Products.jsx";
import { AddProduct } from "./pages/AddProduct.jsx";
import { EditProduct } from "./pages/EditProduct.jsx";
import { ProductDetails } from "./pages/ProductDetails.jsx";
import { Orders } from "./pages/Orders.jsx";
import apiService from "./services/apiService.js";

export default function App() {
  // Navigation tab state
  const [currentTab, setCurrentTab] = useState("dashboard");

  // Selected entities for editing / viewing
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);

  // Global counts for navbar
  const [productCount, setProductCount] = useState(0);
  const [orderCount, setOrderCount] = useState(0);
  const [outOfStockCount, setOutOfStockCount] = useState(0);
  const [initialStockFilter, setInitialStockFilter] = useState("all");
  const [isResetting, setIsResetting] = useState(false);

  // Toast notifications state
  const [toasts, setToasts] = useState([]);

  const showToast = useCallback(
    (type, title, message) => {
      const newToast = {
        id: Math.random().toString(36).substring(2, 9),
        type,
        title,
        message,
      };
      setToasts((prev) => [...prev, newToast]);

      // Auto dismiss after 4 seconds
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== newToast.id));
      }, 4000);
    },
    []
  );

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Refresh counts
  const refreshGlobalCounts = useCallback(async () => {
    try {
      const stats = await apiService.getDashboardStats();
      setProductCount(stats.totalProducts);
      setOrderCount(stats.totalOrders);
      setOutOfStockCount(stats.outOfStockCount);
    } catch (err) {
      console.error("Failed to load header counts", err);
    }
  }, []);

  useEffect(() => {
    refreshGlobalCounts();
  }, [currentTab, refreshGlobalCounts]);

  const handleNavigate = (tab, param) => {
    if (param?.stockFilter) {
      setInitialStockFilter(param.stockFilter);
    } else {
      setInitialStockFilter("all");
    }
    setCurrentTab(tab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleViewProduct = (product) => {
    setSelectedProduct(product);
    setIsProductModalOpen(true);
  };

  const handleEditProduct = (product) => {
    setSelectedProduct(product);
    setIsProductModalOpen(false);
    setCurrentTab("edit-product");
  };

  const handleDeleteProductFromModal = async (product) => {
    try {
      await apiService.deleteProduct(product.id);
      showToast(
        "success",
        "Product Deleted",
        `"${product.name}" was successfully removed.`
      );
      setIsProductModalOpen(false);
      refreshGlobalCounts();
      if (currentTab === "product-details") {
        setCurrentTab("products");
      }
    } catch (err) {
      showToast("error", "Deletion Failed", err.message || "Failed to delete product.");
    }
  };

  const handleViewOrder = (order) => {
    setSelectedOrder(order);
    setIsOrderModalOpen(true);
  };

  const handleOrderStatusChange = async (orderId, newStatus) => {
    try {
      const updated = await apiService.updateOrderStatus(orderId, newStatus);
      setSelectedOrder(updated);
      showToast(
        "success",
        "Status Updated",
        `Order #${orderId} marked as "${newStatus}".`
      );
      refreshGlobalCounts();
    } catch (err) {
      showToast("error", "Update Failed", err.message || "Could not update order status.");
    }
  };

  const handleResetData = async () => {
    try {
      setIsResetting(true);
      await apiService.resetDatabase();
      showToast(
        "success",
        "Data Reset",
        "Sample JSON catalog and orders restored to factory state."
      );
      await refreshGlobalCounts();
      // Reload current view
      const active = currentTab;
      setCurrentTab("dashboard");
      setTimeout(() => setCurrentTab(active), 50);
    } catch (err) {
      showToast("error", "Reset Failed", err.message || "Failed to reset sample data.");
    } finally {
      setIsResetting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-700 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      {/* Top Navbar */}
      <Navbar
        currentTab={currentTab}
        onSelectTab={handleNavigate}
        productCount={productCount}
        orderCount={orderCount}
        outOfStockCount={outOfStockCount}
        onResetData={handleResetData}
        isResetting={isResetting}
      />

      {/* Main Content Viewport */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {currentTab === "dashboard" && (
          <Dashboard
            onNavigate={handleNavigate}
            onViewProduct={handleViewProduct}
            onViewOrder={handleViewOrder}
          />
        )}

        {currentTab === "products" && (
          <Products
            onNavigate={handleNavigate}
            onViewProduct={handleViewProduct}
            onEditProduct={handleEditProduct}
            initialStockFilter={initialStockFilter}
            showToast={showToast}
          />
        )}

        {currentTab === "add-product" && (
          <AddProduct onNavigate={handleNavigate} showToast={showToast} />
        )}

        {currentTab === "edit-product" && (
          <EditProduct
            product={selectedProduct}
            onNavigate={handleNavigate}
            showToast={showToast}
          />
        )}

        {currentTab === "product-details" && (
          <ProductDetails
            product={selectedProduct}
            onNavigate={handleNavigate}
            onEdit={handleEditProduct}
            onDelete={handleDeleteProductFromModal}
          />
        )}

        {currentTab === "orders" && (
          <Orders onViewOrder={handleViewOrder} showToast={showToast} />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-4 text-center text-xs text-slate-500 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block animate-pulse"></span>
            <span className="font-semibold text-slate-700">Store Management Hub</span>
            <span className="text-slate-300">•</span>
            <span>REST API Connected</span>
          </div>
          <span className="font-mono text-xs text-slate-400">v2.4.0</span>
        </div>
      </footer>

      {/* Global Modals */}
      <ProductDetailsModal
        product={selectedProduct}
        isOpen={isProductModalOpen}
        onClose={() => setIsProductModalOpen(false)}
        onEdit={handleEditProduct}
        onDelete={handleDeleteProductFromModal}
      />

      <OrderDetailsModal
        order={selectedOrder}
        isOpen={isOrderModalOpen}
        onClose={() => setIsOrderModalOpen(false)}
        onStatusChange={handleOrderStatusChange}
      />

      {/* Global Floating Toast Notifications */}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
