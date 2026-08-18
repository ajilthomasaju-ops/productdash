import React from "react";
import { X, Star, Edit3, Trash2, CheckCircle2, AlertCircle } from "lucide-react";

export const ProductDetailsModal = ({
  product,
  isOpen,
  onClose,
  onEdit,
  onDelete,
}) => {
  if (!isOpen || !product) return null;

  const isOutOfStock = product.stock === 0;
  const isLowStock = product.stock > 0 && product.stock <= 5;

  return (
    <div
      id="product-details-modal-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        id="product-details-modal-content"
        className="bg-white border border-slate-200 rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-100 bg-slate-50/60">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-100 uppercase">
              {product.category}
            </span>
            <span className="text-xs font-mono text-slate-500">ID: #{product.id}</span>
          </div>
          <button
            id="close-product-modal-btn"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 space-y-4">
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Image Preview */}
            <div className="sm:w-44 h-44 bg-slate-50 rounded-xl overflow-hidden border border-slate-100 shrink-0">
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

            {/* Info */}
            <div className="flex-1 space-y-2.5">
              <h2 className="text-base font-bold text-slate-900 tracking-tight">
                {product.name}
              </h2>

              <div className="flex items-center gap-1.5 text-amber-500">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <span className="text-xs font-mono font-bold text-slate-800">
                  {product.rating.toFixed(1)} / 5.0
                </span>
              </div>

              {/* Price & Stock Grid */}
              <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-slate-100">
                <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                  <span className="text-[10px] font-semibold uppercase text-slate-400 block">PRICE</span>
                  <span className="text-base font-mono font-bold text-slate-900">
                    ₹{product.price.toLocaleString()}
                  </span>
                </div>

                <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                  <span className="text-[10px] font-semibold uppercase text-slate-400 block">STOCK LEVEL</span>
                  <div className="mt-0.5">
                    {isOutOfStock ? (
                      <span className="inline-flex items-center gap-1 text-xs font-mono font-bold text-rose-600">
                        <AlertCircle className="w-3.5 h-3.5 text-rose-500" /> Out of Stock
                      </span>
                    ) : isLowStock ? (
                      <span className="inline-flex items-center gap-1 text-xs font-mono font-bold text-amber-600">
                        <AlertCircle className="w-3.5 h-3.5 text-amber-500" /> Low ({product.stock})
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-mono font-medium text-emerald-600">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> {product.stock} Units
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Description / Metadata */}
          <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100 text-xs text-slate-600">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 block mb-1">
              RECORD DETAILS
            </span>
            <p className="text-slate-600 leading-relaxed">
              Managed catalog product under <span className="text-slate-900 font-semibold">{product.category}</span>.
              Real-time API sync is active. Updates reflect immediately on all storefront components.
            </p>
          </div>
        </div>

        {/* Footer actions */}
        <div className="px-5 py-3.5 border-t border-slate-100 bg-slate-50/60 flex items-center justify-between">
          <button
            type="button"
            id="modal-delete-product-btn"
            onClick={() => onDelete(product)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-rose-600 bg-rose-50 border border-rose-200 hover:bg-rose-600 hover:text-white transition-all"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>DELETE</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-1.5 rounded-lg text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
            >
              Close
            </button>
            <button
              type="button"
              id="modal-edit-product-btn"
              onClick={() => onEdit(product)}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 transition-all shadow-xs"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Edit Product</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
