import React from "react";
import {
  Eye,
  Edit3,
  Trash2,
  Star,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";

export const ProductTable = ({
  products,
  onView,
  onEdit,
  onDelete,
  sortBy,
  sortOrder,
  onSort,
}) => {
  const renderSortIndicator = (field) => {
    if (sortBy !== field) {
      return <ArrowUpDown className="w-3 h-3 text-slate-400 inline ml-1" />;
    }
    return sortOrder === "asc" ? (
      <ArrowUp className="w-3 h-3 text-indigo-600 inline ml-1" />
    ) : (
      <ArrowDown className="w-3 h-3 text-indigo-600 inline ml-1" />
    );
  };

  return (
    <div id="product-table-wrapper" className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-xs">
      <table className="w-full text-left text-xs text-slate-700 border-collapse">
        <thead className="bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-500 border-b border-slate-200">
          <tr>
            <th scope="col" className="py-3 pl-4 pr-2 w-16">ID</th>
            <th scope="col" className="px-3 py-3">
              <button
                type="button"
                onClick={() => onSort("name")}
                className="flex items-center gap-1 hover:text-slate-900 uppercase font-semibold transition-colors"
              >
                PRODUCT NAME {renderSortIndicator("name")}
              </button>
            </th>
            <th scope="col" className="px-3 py-3">CATEGORY</th>
            <th scope="col" className="px-3 py-3">
              <button
                type="button"
                onClick={() => onSort("price")}
                className="flex items-center gap-1 hover:text-slate-900 uppercase font-semibold transition-colors"
              >
                PRICE {renderSortIndicator("price")}
              </button>
            </th>
            <th scope="col" className="px-3 py-3">
              <button
                type="button"
                onClick={() => onSort("stock")}
                className="flex items-center gap-1 hover:text-slate-900 uppercase font-semibold transition-colors"
              >
                STOCK {renderSortIndicator("stock")}
              </button>
            </th>
            <th scope="col" className="px-3 py-3">
              <button
                type="button"
                onClick={() => onSort("rating")}
                className="flex items-center gap-1 hover:text-slate-900 uppercase font-semibold transition-colors"
              >
                RATING {renderSortIndicator("rating")}
              </button>
            </th>
            <th scope="col" className="py-3 pl-2 pr-4 text-right">ACTIONS</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {products.map((product) => {
            const isOutOfStock = product.stock === 0;
            const isLowStock = product.stock > 0 && product.stock <= 5;

            return (
              <tr
                key={product.id}
                id={`table-row-product-${product.id}`}
                className="hover:bg-slate-50/80 transition-colors group cursor-pointer"
                onClick={() => onView(product)}
              >
                {/* ID */}
                <td className="py-3 pl-4 pr-2 font-mono font-semibold text-slate-400 text-xs">
                  #{product.id}
                </td>

                {/* Product Name + Image */}
                <td className="px-3 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-slate-100 border border-slate-200 overflow-hidden shrink-0">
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
                    <div>
                      <span className="font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors block line-clamp-1">
                        {product.name}
                      </span>
                    </div>
                  </div>
                </td>

                {/* Category */}
                <td className="px-3 py-3">
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 border border-slate-200 uppercase whitespace-nowrap">
                    {product.category}
                  </span>
                </td>

                {/* Price */}
                <td className="px-3 py-3 font-mono font-bold text-slate-900 whitespace-nowrap text-xs">
                  ₹{product.price.toLocaleString()}
                </td>

                {/* Stock Level */}
                <td className="px-3 py-3 whitespace-nowrap">
                  {isOutOfStock ? (
                    <span className="inline-flex items-center gap-1 text-xs font-mono font-bold px-2 py-0.5 rounded-md bg-rose-50 text-rose-700 border border-rose-200">
                      <AlertCircle className="w-3 h-3 text-rose-500" /> 0 (Out)
                    </span>
                  ) : isLowStock ? (
                    <span className="inline-flex items-center gap-1 text-xs font-mono font-bold px-2 py-0.5 rounded-md bg-amber-50 text-amber-700 border border-amber-200">
                      <AlertCircle className="w-3 h-3 text-amber-500" /> {product.stock} (Low)
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs font-mono font-medium px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200">
                      <CheckCircle2 className="w-3 h-3 text-emerald-500" /> {product.stock} Units
                    </span>
                  )}
                </td>

                {/* Rating */}
                <td className="px-3 py-3 whitespace-nowrap">
                  <div className="flex items-center gap-1 text-amber-500">
                    <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                    <span className="text-xs font-mono font-bold text-slate-800">
                      {product.rating.toFixed(1)}
                    </span>
                  </div>
                </td>

                {/* Action Buttons */}
                <td className="py-3 pl-2 pr-4 text-right whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                  <div className="flex items-center justify-end gap-1">
                    <button
                      id={`table-view-btn-${product.id}`}
                      onClick={() => onView(product)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition-colors"
                      title="View Details"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      id={`table-edit-btn-${product.id}`}
                      onClick={() => onEdit(product)}
                      className="p-1.5 rounded-lg text-indigo-600 hover:text-indigo-800 hover:bg-indigo-50 transition-colors"
                      title="Edit Product"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button
                      id={`table-delete-btn-${product.id}`}
                      onClick={() => onDelete(product)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                      title="Delete Product"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};
