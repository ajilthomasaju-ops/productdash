import React from "react";
import { ArrowLeft, Edit3 } from "lucide-react";
import { ProductForm } from "../components/ProductForm.jsx";
import apiService from "../services/apiService.js";

export const EditProduct = ({
  product,
  onNavigate,
  showToast,
}) => {
  if (!product) {
    return (
      <div id="edit-product-empty" className="py-16 text-center bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
        <h3 className="text-base font-bold text-slate-900">No Product Selected for Editing</h3>
        <p className="text-xs text-slate-500 mt-1 mb-5">
          Please select a product from the products catalog to edit.
        </p>
        <button
          onClick={() => onNavigate("products")}
          className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs transition-colors shadow-xs"
        >
          Go to Products
        </button>
      </div>
    );
  }

  const handleEditSubmit = async (formData) => {
    try {
      const updated = await apiService.updateProduct(product.id, formData);
      showToast(
        "success",
        "Product Updated",
        `"${updated.name}" specifications updated successfully.`
      );
      onNavigate("products");
    } catch (err) {
      showToast("error", "Update Failed", err.message || "Failed to update product.");
    }
  };

  return (
    <div id="edit-product-page" className="space-y-5 animate-in fade-in duration-300">
      {/* Header with back navigation */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          id="back-to-products-from-edit-btn"
          onClick={() => onNavigate("products")}
          className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors shadow-2xs"
          title="Back to Products"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <Edit3 className="w-6 h-6 text-indigo-600" />
            Edit Product: {product.name}
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Modify product details, category, stock inventory count, and price.
          </p>
        </div>
      </div>

      {/* Reusable Product Form */}
      <ProductForm
        initialData={product}
        onSubmit={handleEditSubmit}
        isEditing={true}
        onCancel={() => onNavigate("products")}
      />
    </div>
  );
};
