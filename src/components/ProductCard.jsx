import React from "react";
import { Star, Eye, Edit3, Trash2, AlertCircle, CheckCircle2, Package } from "lucide-react";

export const ProductCard = ({
  product,
  onView,
  onEdit,
  onDelete,
}) => {
  const isOutOfStock = product.stock === 0;
  const isLowStock = product.stock > 0 && product.stock <= 5;

  return (
    <div
      id={`product-card-${product.id}`}
      className="bg-white border border-slate-200/90 rounded-xl overflow-hidden flex flex-col justify-between transition-all duration-200 hover:border-indigo-200 hover:shadow-md group"
    >
      {/* Top Image & Category Tag */}
      <div>
        <div className="relative aspect-4/3 w-full bg-slate-50 overflow-hidden border-b border-slate-100">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            onError={(e) => {
              e.target.src =
                "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80";
            }}
            referrerPolicy="no-referrer"
          />

          {/* Category Chip */}
          <div className="absolute top-2.5 left-2.5">
            <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-md bg-white/95 text-slate-800 border border-slate-200 shadow-xs backdrop-blur-xs">
              {product.category}
            </span>
          </div>

          {/* Rating */}
          <div className="absolute top-2.5 right-2.5 flex items-center gap-1 bg-white/95 border border-slate-200 px-2 py-0.5 rounded-md text-amber-500 shadow-xs backdrop-blur-xs">
            <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
            <span className="text-xs font-mono font-bold text-slate-800">
              {product.rating.toFixed(1)}
            </span>
          </div>
        </div>

        {/* Card Body */}
        <div className="p-4 space-y-2.5">
          <div>
            <span className="text-[10px] font-mono text-slate-400 block font-medium">SKU: #{product.id}</span>
            <h3 className="text-sm font-bold text-slate-900 tracking-tight line-clamp-1 group-hover:text-indigo-600 transition-colors">
              {product.name}
            </h3>
          </div>

          <div className="flex items-baseline justify-between pt-2 border-t border-slate-100">
            <div>
              <span className="text-[10px] font-semibold uppercase text-slate-400 block">PRICE</span>
              <span className="text-base font-mono font-bold text-slate-900">
                ₹{product.price.toLocaleString()}
              </span>
            </div>

            <div className="text-right">
              <span className="text-[10px] font-semibold uppercase text-slate-400 block">INVENTORY</span>
              {isOutOfStock ? (
                <span className="inline-flex items-center gap-1 text-xs font-mono font-bold text-rose-600">
                  <AlertCircle className="w-3 h-3 text-rose-500" /> 0 Units
                </span>
              ) : isLowStock ? (
                <span className="inline-flex items-center gap-1 text-xs font-mono font-bold text-amber-600">
                  <AlertCircle className="w-3 h-3 text-amber-500" /> {product.stock} Low
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-xs font-mono font-medium text-emerald-600">
                  <CheckCircle2 className="w-3 h-3 text-emerald-500" /> {product.stock} Units
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="px-3.5 py-2.5 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between gap-1.5">
        <button
          id={`view-btn-${product.id}`}
          onClick={() => onView(product)}
          className="flex-1 inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition-colors shadow-2xs"
          title="Quick View Details"
        >
          <Eye className="w-3.5 h-3.5 text-slate-500" />
          <span>VIEW</span>
        </button>

        <button
          id={`edit-btn-${product.id}`}
          onClick={() => onEdit(product)}
          className="flex-1 inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-indigo-50 border border-indigo-100 text-indigo-700 hover:bg-indigo-600 hover:text-white transition-all shadow-2xs"
          title="Edit Product"
        >
          <Edit3 className="w-3.5 h-3.5" />
          <span>EDIT</span>
        </button>

        <button
          id={`delete-btn-${product.id}`}
          onClick={() => onDelete(product)}
          className="p-1.5 rounded-lg text-xs bg-white border border-slate-200 text-slate-400 hover:text-rose-600 hover:bg-rose-50 hover:border-rose-200 transition-colors shadow-2xs"
          title="Delete Product"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
