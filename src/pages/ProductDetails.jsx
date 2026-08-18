import React from "react";
import { ArrowLeft, Star, Edit3, Trash2, CheckCircle2, AlertCircle, Package } from "lucide-react";

export const ProductDetails = ({
  product,
  onNavigate,
  onEdit,
  onDelete,
}) => {
  if (!product) {
    return (
      <div id="product-details-empty" className="py-16 text-center bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
        <h3 className="text-base font-bold text-slate-900">No Product Selected</h3>
        <p className="text-xs text-slate-500 mt-1 mb-5">
          Please select a product from the catalog to view details.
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

  const isOutOfStock = product.stock === 0;
  const isLowStock = product.stock > 0 && product.stock <= 5;

  return (
    <div id="product-details-page" className="space-y-5 animate-in fade-in duration-300">
      {/* Header with back navigation */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            type="button"
            id="back-from-details-btn"
            onClick={() => onNavigate("products")}
            className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors shadow-2xs"
            title="Back to Products"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
              {product.name}
            </h1>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-xs font-mono text-slate-500">ID: #{product.id}</span>
              <span className="text-slate-300">•</span>
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-100 uppercase">
                {product.category}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            id="edit-from-details-btn"
            onClick={() => onEdit(product)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs transition-all shadow-xs"
          >
            <Edit3 className="w-4 h-4" />
            <span>Edit Product</span>
          </button>
          <button
            id="delete-from-details-btn"
            onClick={() => onDelete(product)}
            className="p-2 rounded-lg bg-rose-50 hover:bg-rose-600 text-rose-600 hover:text-white border border-rose-200 transition-all shadow-2xs"
            title="Delete Product"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main product card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left: Image */}
        <div className="aspect-4/3 sm:aspect-square bg-slate-50 rounded-xl overflow-hidden border border-slate-100 flex items-center justify-center">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.target.src =
                "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80";
            }}
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Right: Specifications & Metrics */}
        <div className="flex flex-col justify-between space-y-5">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase font-semibold tracking-wider text-slate-400">
                Catalog Specifications
              </span>
              <div className="flex items-center gap-1 text-amber-500 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <span className="text-xs font-mono font-bold text-slate-800">
                  {product.rating.toFixed(1)} / 5.0
                </span>
              </div>
            </div>

            {/* Price Box */}
            <div className="mt-4 bg-slate-50 rounded-xl p-5 border border-slate-100">
              <span className="text-xs uppercase font-semibold text-slate-400 block">Selling Price</span>
              <span className="text-3xl font-mono font-bold text-slate-900 mt-0.5 block">
                ₹{product.price.toLocaleString()}
              </span>
            </div>

            {/* Stock & Availability */}
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                <span className="text-xs uppercase font-semibold text-slate-400 block">Stock Status</span>
                <div className="mt-1">
                  {isOutOfStock ? (
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-600">
                      <AlertCircle className="w-4 h-4 text-rose-500" /> Out of Stock
                    </span>
                  ) : isLowStock ? (
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-600">
                      <AlertCircle className="w-4 h-4 text-amber-500" /> Low ({product.stock})
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-600">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" /> In Stock
                    </span>
                  )}
                </div>
              </div>

              <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                <span className="text-xs uppercase font-semibold text-slate-400 block">Units Available</span>
                <span className="text-base font-mono font-bold text-slate-900 mt-1 block">
                  {product.stock} units
                </span>
              </div>
            </div>
          </div>

          {/* Quick info note */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 text-xs text-slate-600">
            <p className="font-semibold text-slate-900 mb-1 flex items-center gap-2">
              <Package className="w-4 h-4 text-indigo-600" /> SYNCED REST RECORD #{product.id}
            </p>
            <p className="leading-relaxed">
              Updates made through the Edit form persist dynamically into the REST database and reflect in all charts, catalogs, and order breakdowns.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
