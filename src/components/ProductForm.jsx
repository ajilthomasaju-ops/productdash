import React, { useState, useEffect } from "react";
import {
  Save,
  Package,
  Star,
  Image as ImageIcon,
  Sparkles,
  AlertCircle,
} from "lucide-react";

const CATEGORIES = [
  "Electronics",
  "Footwear",
  "Accessories",
  "Fashion",
  "Sports",
  "Home",
  "Books",
  "Beauty",
  "Appliances",
];

const PRESET_IMAGES = [
  {
    label: "Headphones",
    url: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80",
  },
  {
    label: "Sneakers",
    url: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80",
  },
  {
    label: "Smart Watch",
    url: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80",
  },
  {
    label: "Keyboard",
    url: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&auto=format&fit=crop&q=80",
  },
  {
    label: "Camera",
    url: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600&auto=format&fit=crop&q=80",
  },
  {
    label: "Apparel",
    url: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=600&auto=format&fit=crop&q=80",
  },
];

export const ProductForm = ({
  initialData,
  onSubmit,
  isEditing = false,
  onCancel,
}) => {
  const [name, setName] = useState(initialData?.name || "");
  const [category, setCategory] = useState(initialData?.category || "Electronics");
  const [price, setPrice] = useState(initialData?.price ? String(initialData.price) : "");
  const [stock, setStock] = useState(initialData?.stock !== undefined ? String(initialData.stock) : "10");
  const [rating, setRating] = useState(initialData?.rating ? String(initialData.rating) : "4.5");
  const [image, setImage] = useState(
    initialData?.image ||
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80"
  );

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (initialData) {
      setName(initialData.name);
      setCategory(initialData.category);
      setPrice(String(initialData.price));
      setStock(String(initialData.stock));
      setRating(String(initialData.rating));
      setImage(initialData.image);
    }
  }, [initialData]);

  const validate = () => {
    const errs = {};
    if (!name.trim()) {
      errs.name = "Product name is required.";
    }
    if (!category.trim()) {
      errs.category = "Category is required.";
    }
    const numPrice = Number(price);
    if (!price || isNaN(numPrice) || numPrice <= 0) {
      errs.price = "Price must be a valid number greater than 0.";
    }
    const numStock = Number(stock);
    if (stock === "" || isNaN(numStock) || numStock < 0 || !Number.isInteger(numStock)) {
      errs.stock = "Stock must be a non-negative whole integer.";
    }
    const numRating = Number(rating);
    if (rating === "" || isNaN(numRating) || numRating < 0 || numRating > 5) {
      errs.rating = "Rating must be between 0.0 and 5.0.";
    }
    if (!image.trim()) {
      errs.image = "Image URL is required.";
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      setIsSubmitting(true);
      await onSubmit({
        name: name.trim(),
        category: category.trim(),
        price: Number(price),
        stock: Number(stock),
        rating: Number(rating),
        image: image.trim(),
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleApplyPresetImage = (url) => {
    setImage(url);
  };

  return (
    <div id="product-form-container" className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Form Input Columns (8 cols on lg) */}
      <div className="lg:col-span-8">
        <form
          onSubmit={handleSubmit}
          className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-xs space-y-5"
        >
          {/* Header */}
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Package className="w-5 h-5 text-indigo-600" />
              {isEditing ? "Edit Product Specifications" : "Create New Product Entry"}
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Provide product details, pricing, inventory stock, and image preview.
            </p>
          </div>

          {/* Product Name */}
          <div>
            <label
              htmlFor="product-name-input"
              className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5"
            >
              Product Name *
            </label>
            <input
              id="product-name-input"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
              }}
              placeholder="e.g. Wireless Noise-Cancelling Headphones"
              className={`w-full px-3.5 py-2 bg-white border ${
                errors.name ? "border-rose-500 ring-1 ring-rose-100" : "border-slate-200"
              } rounded-lg text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all`}
            />
            {errors.name && (
              <p className="text-xs text-rose-600 mt-1.5 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" /> {errors.name}
              </p>
            )}
          </div>

          {/* Category & Price Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Category Dropdown */}
            <div>
              <label
                htmlFor="product-category-select"
                className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5"
              >
                Category *
              </label>
              <select
                id="product-category-select"
                value={category}
                onChange={(e) => {
                  setCategory(e.target.value);
                  if (errors.category) setErrors((prev) => ({ ...prev, category: undefined }));
                }}
                className={`w-full px-3.5 py-2 bg-white border ${
                  errors.category ? "border-rose-500 ring-1 ring-rose-100" : "border-slate-200"
                } rounded-lg text-xs text-slate-900 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all`}
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Price */}
            <div>
              <label
                htmlFor="product-price-input"
                className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5"
              >
                Price (₹) *
              </label>
              <input
                id="product-price-input"
                type="number"
                step="1"
                min="1"
                value={price}
                onChange={(e) => {
                  setPrice(e.target.value);
                  if (errors.price) setErrors((prev) => ({ ...prev, price: undefined }));
                }}
                placeholder="2499"
                className={`w-full px-3.5 py-2 bg-white border ${
                  errors.price ? "border-rose-500 ring-1 ring-rose-100" : "border-slate-200"
                } rounded-lg text-xs font-mono text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all`}
              />
              {errors.price && (
                <p className="text-xs text-rose-600 mt-1.5 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" /> {errors.price}
                </p>
              )}
            </div>
          </div>

          {/* Stock & Rating Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Stock */}
            <div>
              <label
                htmlFor="product-stock-input"
                className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5"
              >
                Inventory Stock (Units) *
              </label>
              <input
                id="product-stock-input"
                type="number"
                min="0"
                step="1"
                value={stock}
                onChange={(e) => {
                  setStock(e.target.value);
                  if (errors.stock) setErrors((prev) => ({ ...prev, stock: undefined }));
                }}
                placeholder="15"
                className={`w-full px-3.5 py-2 bg-white border ${
                  errors.stock ? "border-rose-500 ring-1 ring-rose-100" : "border-slate-200"
                } rounded-lg text-xs font-mono text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all`}
              />
              {errors.stock && (
                <p className="text-xs text-rose-600 mt-1.5 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" /> {errors.stock}
                </p>
              )}
            </div>

            {/* Rating */}
            <div>
              <label
                htmlFor="product-rating-input"
                className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5"
              >
                Customer Rating (0 - 5.0) *
              </label>
              <input
                id="product-rating-input"
                type="number"
                step="0.1"
                min="0"
                max="5"
                value={rating}
                onChange={(e) => {
                  setRating(e.target.value);
                  if (errors.rating) setErrors((prev) => ({ ...prev, rating: undefined }));
                }}
                placeholder="4.5"
                className={`w-full px-3.5 py-2 bg-white border ${
                  errors.rating ? "border-rose-500 ring-1 ring-rose-100" : "border-slate-200"
                } rounded-lg text-xs font-mono text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all`}
              />
              {errors.rating && (
                <p className="text-xs text-rose-600 mt-1.5 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" /> {errors.rating}
                </p>
              )}
            </div>
          </div>

          {/* Image URL & Presets */}
          <div>
            <label
              htmlFor="product-image-input"
              className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5"
            >
              Image URL *
            </label>
            <input
              id="product-image-input"
              type="url"
              value={image}
              onChange={(e) => {
                setImage(e.target.value);
                if (errors.image) setErrors((prev) => ({ ...prev, image: undefined }));
              }}
              placeholder="https://images.unsplash.com/..."
              className={`w-full px-3.5 py-2 bg-white border ${
                errors.image ? "border-rose-500 ring-1 ring-rose-100" : "border-slate-200"
              } rounded-lg text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all`}
            />

            {/* Quick image preset chips */}
            <div className="mt-2.5 flex items-center flex-wrap gap-1.5">
              <span className="text-[11px] font-medium text-slate-500 mr-1 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-indigo-500" /> Presets:
              </span>
              {PRESET_IMAGES.map((preset, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleApplyPresetImage(preset.url)}
                  className="px-2.5 py-1 rounded-md bg-slate-100 hover:bg-slate-200 text-xs font-medium text-slate-700 hover:text-slate-900 transition-colors"
                >
                  {preset.label}
                </button>
              ))}
            </div>

            {errors.image && (
              <p className="text-xs text-rose-600 mt-1.5 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" /> {errors.image}
              </p>
            )}
          </div>

          {/* Buttons */}
          <div className="pt-5 border-t border-slate-100 flex items-center justify-end gap-3">
            {onCancel && (
              <button
                type="button"
                id="cancel-product-form-btn"
                onClick={onCancel}
                className="px-4 py-2 rounded-lg bg-white hover:bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 hover:text-slate-900 transition-colors"
              >
                Cancel
              </button>
            )}

            <button
              type="submit"
              id="submit-product-form-btn"
              disabled={isSubmitting}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs shadow-xs transition-all disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              <span>{isSubmitting ? "Saving..." : isEditing ? "Save Changes" : "Create Product"}</span>
            </button>
          </div>
        </form>
      </div>

      {/* Live Preview Column (4 cols on lg) */}
      <div className="lg:col-span-4 space-y-3">
        <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
          <ImageIcon className="w-4 h-4 text-indigo-600" />
          Live Card Preview
        </div>

        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden p-4 space-y-3.5 shadow-xs">
          <div className="aspect-4/3 rounded-lg overflow-hidden bg-slate-50 border border-slate-100 relative">
            <img
              src={image || "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80"}
              alt="Preview"
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.src =
                  "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80";
              }}
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-2.5 left-2.5">
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-white/95 text-slate-800 border border-slate-200 shadow-xs">
                {category}
              </span>
            </div>
            <div className="absolute top-2.5 right-2.5 flex items-center gap-1 bg-white/95 border border-slate-200 px-2 py-0.5 rounded-md text-amber-500 shadow-xs">
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              <span className="text-xs font-mono font-bold text-slate-800">
                {Number(rating || 0).toFixed(1)}
              </span>
            </div>
          </div>

          <div>
            <span className="text-[10px] font-mono text-slate-400 block font-medium">
              {isEditing ? `SKU: #${initialData?.id}` : "SKU: #NEW"}
            </span>
            <h3 className="text-sm font-bold text-slate-900 line-clamp-1">
              {name || "Untitled Product"}
            </h3>
          </div>

          <div className="flex items-center justify-between pt-2.5 border-t border-slate-100">
            <div>
              <span className="text-[10px] font-semibold uppercase text-slate-400 block">PRICE</span>
              <span className="text-base font-mono font-bold text-slate-900">
                ₹{Number(price || 0).toLocaleString()}
              </span>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-semibold uppercase text-slate-400 block">STOCK</span>
              <span
                className={`text-xs font-mono font-bold ${
                  Number(stock) === 0
                    ? "text-rose-600"
                    : Number(stock) <= 5
                    ? "text-amber-600"
                    : "text-emerald-600"
                }`}
              >
                {Number(stock) === 0 ? "Out of Stock" : `${stock || 0} Units`}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
