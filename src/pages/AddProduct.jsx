import React from "react";
import { ArrowLeft, PlusCircle } from "lucide-react";
import { ProductForm } from "../components/ProductForm.jsx";
import apiService from "../services/apiService.js";

export const AddProduct = ({ onNavigate, showToast }) => {
  const handleAddSubmit = async (formData) => {
    try {
      const created = await apiService.createProduct(formData);
      showToast(
        "success",
        "Product Created",
        `"${created.name}" was successfully added to inventory (ID #${created.id}).`
      );
      onNavigate("products");
    } catch (err) {
      showToast("error", "Failed to Add Product", err.message || "An error occurred while saving.");
    }
  };

  return (
    <div id="add-product-page" className="space-y-5 animate-in fade-in duration-300">
      {/* Header with back navigation */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          id="back-to-products-btn"
          onClick={() => onNavigate("products")}
          className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors shadow-2xs"
          title="Back to Products"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <PlusCircle className="w-6 h-6 text-indigo-600" />
            Add New Store Product
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Create a new item in your e-commerce catalog with real-time card preview.
          </p>
        </div>
      </div>

      {/* Reusable Product Form */}
      <ProductForm
        onSubmit={handleAddSubmit}
        isEditing={false}
        onCancel={() => onNavigate("products")}
      />
    </div>
  );
};
