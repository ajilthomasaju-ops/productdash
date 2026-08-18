import React, { useState, useEffect, useMemo, useCallback } from "react";
import {
  LayoutGrid,
  List,
  Plus,
  RefreshCw,
  AlertCircle,
  Package,
} from "lucide-react";
import { ProductCard } from "../components/ProductCard.jsx";
import { ProductTable } from "../components/ProductTable.jsx";
import { SearchBar } from "../components/SearchBar.jsx";
import { Pagination } from "../components/Pagination.jsx";
import apiService from "../services/apiService.js";

const CATEGORIES = [
  "All",
  "Electronics",
  "Footwear",
  "Accessories",
  "Fashion",
  "Sports",
  "Home",
];

const ITEMS_PER_PAGE = 8;

export const Products = ({
  onNavigate,
  onViewProduct,
  onEditProduct,
  initialStockFilter = "all",
  showToast,
}) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // View mode: Grid or Table
  const [viewMode, setViewMode] = useState("grid");

  // Filters & Sorting state
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [stockFilter, setStockFilter] = useState(initialStockFilter);
  const [sortOption, setSortOption] = useState("none");
  const [tableSortBy, setTableSortBy] = useState("name");
  const [tableSortOrder, setTableSortOrder] = useState("asc");

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);

  // Sync initialStockFilter if passed from navbar or dashboard
  useEffect(() => {
    if (initialStockFilter) {
      setStockFilter(initialStockFilter);
    }
  }, [initialStockFilter]);

  // Fetch all products from API
  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await apiService.getProducts();
      setProducts(data);
    } catch (err) {
      setError(err.message || "Failed to load products from API.");
      showToast("error", "Error", "Could not fetch products catalog.");
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // Delete handler
  const handleDeleteProduct = async (product) => {
    if (!window.confirm(`Are you sure you want to remove "${product.name}"?`)) {
      return;
    }

    try {
      await apiService.deleteProduct(product.id);
      setProducts((prev) => prev.filter((p) => p.id !== product.id));
      showToast(
        "success",
        "Product Deleted",
        `"${product.name}" was removed from the inventory.`
      );
    } catch (err) {
      showToast("error", "Failed to Delete", err.message || "Error deleting product.");
    }
  };

  // Filter & Search Logic
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      // Search by name or category
      const matchesSearch =
        searchTerm.trim() === "" ||
        p.name.toLowerCase().includes(searchTerm.toLowerCase().trim()) ||
        p.category.toLowerCase().includes(searchTerm.toLowerCase().trim()) ||
        p.id.toString().includes(searchTerm.trim());

      // Category filter
      const matchesCategory =
        selectedCategory === "All" ||
        p.category.toLowerCase() === selectedCategory.toLowerCase();

      // Stock status filter
      let matchesStock = true;
      if (stockFilter === "in-stock") {
        matchesStock = p.stock > 0;
      } else if (stockFilter === "low-stock") {
        matchesStock = p.stock > 0 && p.stock <= 5;
      } else if (stockFilter === "out-of-stock") {
        matchesStock = p.stock === 0;
      }

      return matchesSearch && matchesCategory && matchesStock;
    });
  }, [products, searchTerm, selectedCategory, stockFilter]);

  // Sorting Logic
  const sortedProducts = useMemo(() => {
    const list = [...filteredProducts];

    // If in table mode, table sorting takes precedence
    if (viewMode === "table") {
      list.sort((a, b) => {
        const order = tableSortOrder === "asc" ? 1 : -1;
        if (tableSortBy === "name") {
          return a.name.localeCompare(b.name) * order;
        }
        if (tableSortBy === "price") {
          return (a.price - b.price) * order;
        }
        if (tableSortBy === "stock") {
          return (a.stock - b.stock) * order;
        }
        if (tableSortBy === "rating") {
          return (a.rating - b.rating) * order;
        }
        return 0;
      });
      return list;
    }

    // Grid Mode Sorting
    switch (sortOption) {
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "rating-desc":
        list.sort((a, b) => b.rating - a.rating);
        break;
      case "stock-asc":
        list.sort((a, b) => a.stock - b.stock);
        break;
      case "stock-desc":
        list.sort((a, b) => b.stock - a.stock);
        break;
      case "name-asc":
        list.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        break;
    }

    return list;
  }, [filteredProducts, sortOption, viewMode, tableSortBy, tableSortOrder]);

  // Reset pagination when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, selectedCategory, stockFilter, sortOption, viewMode]);

  // Paginated Slice
  const totalPages = Math.ceil(sortedProducts.length / ITEMS_PER_PAGE);
  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return sortedProducts.slice(start, start + ITEMS_PER_PAGE);
  }, [sortedProducts, currentPage]);

  const handleTableSort = (field) => {
    if (tableSortBy === field) {
      setTableSortOrder((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setTableSortBy(field);
      setTableSortOrder("asc");
    }
  };

  const handleResetFilters = () => {
    setSearchTerm("");
    setSelectedCategory("All");
    setStockFilter("all");
    setSortOption("none");
  };

  return (
    <div id="products-page" className="space-y-5 animate-in fade-in duration-300">
      {/* Header & Primary CTA */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <Package className="w-6 h-6 text-indigo-600" />
            Products Inventory Catalog
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Manage, filter, search and update products in your store database.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            id="add-product-main-btn"
            onClick={() => onNavigate("add-product")}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs transition-all shadow-xs"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Product</span>
          </button>
        </div>
      </div>

      {/* Filter & Control Bar */}
      <div
        id="products-control-bar"
        className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs space-y-3.5"
      >
        {/* Top line: Search (8 cols), View Mode Toggle (4 cols) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
          <div className="md:col-span-8">
            <SearchBar
              id="catalog-search-bar"
              value={searchTerm}
              onChange={setSearchTerm}
              placeholder="Search products by title, category, or ID #..."
            />
          </div>

          <div className="md:col-span-4 flex items-center justify-end gap-2">
            {/* View Mode Toggle: Grid vs Table */}
            <div className="flex items-center bg-slate-100 p-1 rounded-lg border border-slate-200">
              <button
                type="button"
                id="view-mode-grid-btn"
                onClick={() => setViewMode("grid")}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold flex items-center gap-1.5 transition-all ${
                  viewMode === "grid"
                    ? "bg-white text-slate-900 shadow-2xs"
                    : "text-slate-500 hover:text-slate-900"
                }`}
                title="Grid View"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Grid</span>
              </button>
              <button
                type="button"
                id="view-mode-table-btn"
                onClick={() => setViewMode("table")}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold flex items-center gap-1.5 transition-all ${
                  viewMode === "table"
                    ? "bg-white text-slate-900 shadow-2xs"
                    : "text-slate-500 hover:text-slate-900"
                }`}
                title="Table View"
              >
                <List className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Table</span>
              </button>
            </div>

            {/* Refresh Catalog */}
            <button
              type="button"
              id="refresh-products-btn"
              onClick={fetchProducts}
              className="p-2 rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-colors shadow-2xs"
              title="Refresh Products"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin text-indigo-600" : ""}`} />
            </button>
          </div>
        </div>

        {/* Second line: Categories, Stock filter, Sorting dropdown */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-slate-100">
          {/* Category Filter */}
          <div>
            <label htmlFor="filter-category-select" className="sr-only">Filter by Category</label>
            <select
              id="filter-category-select"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-medium text-slate-800 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 shadow-2xs"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  Category: {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Stock Filter */}
          <div>
            <label htmlFor="filter-stock-select" className="sr-only">Filter by Stock</label>
            <select
              id="filter-stock-select"
              value={stockFilter}
              onChange={(e) => setStockFilter(e.target.value)}
              className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-medium text-slate-800 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 shadow-2xs"
            >
              <option value="all">Stock: All Inventory</option>
              <option value="in-stock">Stock: In Stock Only</option>
              <option value="low-stock">Stock: Low Stock (&le; 5)</option>
              <option value="out-of-stock">Stock: Out of Stock (0)</option>
            </select>
          </div>

          {/* Grid Sort Option (Enabled in Grid view) */}
          <div>
            <label htmlFor="sort-products-select" className="sr-only">Sort Products</label>
            <select
              id="sort-products-select"
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
              disabled={viewMode === "table"}
              className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-xs font-medium text-slate-800 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 shadow-2xs disabled:opacity-50"
            >
              <option value="none">Sort: Default</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating-desc">Rating: Highest First</option>
              <option value="stock-asc">Stock: Lowest First</option>
              <option value="stock-desc">Stock: Highest First</option>
              <option value="name-asc">Name: Alphabetical (A-Z)</option>
            </select>
          </div>
        </div>

        {/* Active Filter Indicators Bar */}
        {(searchTerm || selectedCategory !== "All" || stockFilter !== "all" || sortOption !== "none") && (
          <div className="flex items-center justify-between pt-2.5 border-t border-slate-100 text-xs text-slate-600">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-semibold text-slate-500">Active filters:</span>
              {selectedCategory !== "All" && (
                <span className="px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-100 font-medium">
                  {selectedCategory}
                </span>
              )}
              {stockFilter !== "all" && (
                <span className="px-2 py-0.5 rounded-md bg-amber-50 text-amber-700 border border-amber-200 font-medium">
                  {stockFilter}
                </span>
              )}
              {searchTerm && (
                <span className="px-2 py-0.5 rounded-md bg-sky-50 text-sky-700 border border-sky-200 font-medium">
                  "{searchTerm}"
                </span>
              )}
            </div>
            <button
              onClick={handleResetFilters}
              className="text-indigo-600 hover:text-indigo-800 font-semibold"
            >
              Reset All
            </button>
          </div>
        )}
      </div>

      {/* Loading state */}
      {loading && (
        <div id="products-loading-spinner" className="py-20 flex flex-col items-center justify-center space-y-3">
          <div className="w-8 h-8 border-3 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-xs font-semibold text-slate-500">Loading catalog from database...</p>
        </div>
      )}

      {/* Error state */}
      {error && !loading && (
        <div id="products-error-banner" className="py-16 text-center bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
          <div className="inline-flex p-3.5 rounded-xl bg-rose-50 text-rose-600 border border-rose-100 mb-3">
            <AlertCircle className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-slate-900">Error loading catalog</h3>
          <p className="text-xs text-slate-500 mt-1 mb-5">{error}</p>
          <button
            onClick={fetchProducts}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs transition-colors shadow-xs"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Retry</span>
          </button>
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && filteredProducts.length === 0 && (
        <div id="products-empty-banner" className="py-16 text-center bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
          <div className="inline-flex p-3.5 rounded-xl bg-slate-100 text-slate-500 mb-3">
            <Package className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-slate-900">No products found</h3>
          <p className="text-xs text-slate-500 mt-1 mb-5 max-w-md mx-auto">
            We couldn't find any products matching your search or filters. Try adjusting your query.
          </p>
          <button
            onClick={handleResetFilters}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset Search & Filters</span>
          </button>
        </div>
      )}

      {/* Products Content: Grid or Table View */}
      {!loading && !error && filteredProducts.length > 0 && (
        <div className="space-y-4">
          {viewMode === "grid" ? (
            <div
              id="products-grid-container"
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5"
            >
              {paginatedProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onView={onViewProduct}
                  onEdit={onEditProduct}
                  onDelete={handleDeleteProduct}
                />
              ))}
            </div>
          ) : (
            <ProductTable
              products={paginatedProducts}
              onView={onViewProduct}
              onEdit={onEditProduct}
              onDelete={handleDeleteProduct}
              sortBy={tableSortBy}
              sortOrder={tableSortOrder}
              onSort={handleTableSort}
            />
          )}

          {/* Pagination Component */}
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={sortedProducts.length}
            pageSize={ITEMS_PER_PAGE}
            onPageChange={setCurrentPage}
          />
        </div>
      )}
    </div>
  );
};
