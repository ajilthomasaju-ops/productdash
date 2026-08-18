import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";

const DB_FILE = path.join(process.cwd(), "db.json");

const initialDatabase = {
  products: [
    {
      id: 1,
      name: "Wireless Headphones",
      category: "Electronics",
      price: 2499,
      stock: 15,
      rating: 4.5,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80"
    },
    {
      id: 2,
      name: "Running Shoes",
      category: "Footwear",
      price: 3299,
      stock: 8,
      rating: 4.2,
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=80"
    },
    {
      id: 3,
      name: "Mechanical Gaming Keyboard",
      category: "Electronics",
      price: 4999,
      stock: 0,
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&auto=format&fit=crop&q=80"
    },
    {
      id: 4,
      name: "Minimalist Leather Watch",
      category: "Accessories",
      price: 1899,
      stock: 12,
      rating: 4.6,
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80"
    },
    {
      id: 5,
      name: "Organic Cotton Hoodie",
      category: "Fashion",
      price: 1499,
      stock: 25,
      rating: 4.3,
      image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=600&auto=format&fit=crop&q=80"
    },
    {
      id: 6,
      name: "Stainless Steel Water Bottle",
      category: "Sports",
      price: 799,
      stock: 4,
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&auto=format&fit=crop&q=80"
    },
    {
      id: 7,
      name: "Smart Fitness Band",
      category: "Electronics",
      price: 1999,
      stock: 18,
      rating: 4.1,
      image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=600&auto=format&fit=crop&q=80"
    },
    {
      id: 8,
      name: "Classic Denim Jacket",
      category: "Fashion",
      price: 2799,
      stock: 0,
      rating: 4.4,
      image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=600&auto=format&fit=crop&q=80"
    },
    {
      id: 9,
      name: "Ceramic Pour-Over Coffee Set",
      category: "Home",
      price: 1299,
      stock: 7,
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1517256064527-09c73fc73e38?w=600&auto=format&fit=crop&q=80"
    },
    {
      id: 10,
      name: "Ergonomic Office Chair Cushion",
      category: "Home",
      price: 899,
      stock: 3,
      rating: 4.0,
      image: "https://images.unsplash.com/photo-1580481077195-c9c0b296df44?w=600&auto=format&fit=crop&q=80"
    },
    {
      id: 11,
      name: "Polarized Sunglasses",
      category: "Accessories",
      price: 1199,
      stock: 20,
      rating: 4.5,
      image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&auto=format&fit=crop&q=80"
    },
    {
      id: 12,
      name: "Yoga Non-Slip Mat",
      category: "Sports",
      price: 1099,
      stock: 0,
      rating: 4.6,
      image: "https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=600&auto=format&fit=crop&q=80"
    }
  ],
  orders: [
    {
      id: 1001,
      customer: "John Doe",
      email: "john.doe@example.com",
      date: "2026-08-05",
      status: "Delivered",
      total: 5499,
      items: 3,
      itemsDetail: [
        { productId: 1, productName: "Wireless Headphones", quantity: 1, price: 2499 },
        { productId: 2, productName: "Running Shoes", quantity: 1, price: 3000 }
      ]
    },
    {
      id: 1002,
      customer: "Sarah Connor",
      email: "sarah.c@example.com",
      date: "2026-08-08",
      status: "Delivered",
      total: 4999,
      items: 1,
      itemsDetail: [
        { productId: 3, productName: "Mechanical Gaming Keyboard", quantity: 1, price: 4999 }
      ]
    },
    {
      id: 1003,
      customer: "Michael Scott",
      email: "m.scott@dunder.com",
      date: "2026-08-11",
      status: "Shipped",
      total: 3398,
      items: 2,
      itemsDetail: [
        { productId: 4, productName: "Minimalist Leather Watch", quantity: 1, price: 1899 },
        { productId: 5, productName: "Organic Cotton Hoodie", quantity: 1, price: 1499 }
      ]
    },
    {
      id: 1004,
      customer: "Emma Watson",
      email: "emma.w@example.com",
      date: "2026-08-12",
      status: "Processing",
      total: 2098,
      items: 2,
      itemsDetail: [
        { productId: 6, productName: "Stainless Steel Water Bottle", quantity: 1, price: 799 },
        { productId: 9, productName: "Ceramic Pour-Over Coffee Set", quantity: 1, price: 1299 }
      ]
    },
    {
      id: 1005,
      customer: "David Miller",
      email: "david.m@example.com",
      date: "2026-08-14",
      status: "Delivered",
      total: 7497,
      items: 3,
      itemsDetail: [
        { productId: 1, productName: "Wireless Headphones", quantity: 3, price: 2499 }
      ]
    },
    {
      id: 1006,
      customer: "Elena Rostova",
      email: "elena.r@example.com",
      date: "2026-08-15",
      status: "Processing",
      total: 3998,
      items: 2,
      itemsDetail: [
        { productId: 7, productName: "Smart Fitness Band", quantity: 2, price: 1999 }
      ]
    },
    {
      id: 1007,
      customer: "Carlos Santos",
      email: "carlos.s@example.com",
      date: "2026-08-16",
      status: "Cancelled",
      total: 2799,
      items: 1,
      itemsDetail: [
        { productId: 8, productName: "Classic Denim Jacket", quantity: 1, price: 2799 }
      ]
    }
  ]
};

function readDb() {
  try {
    if (fs.existsSync(DB_FILE)) {
      const data = fs.readFileSync(DB_FILE, "utf-8");
      return JSON.parse(data);
    }
  } catch (err) {
    console.error("Error reading db.json, falling back to initial data:", err);
  }
  // Initialize file if not existing
  writeDb(initialDatabase);
  return initialDatabase;
}

function writeDb(data) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), "utf-8");
  } catch (err) {
    console.error("Error writing db.json:", err);
  }
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // ---------------- API ROUTES ----------------

  // Health check
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // Reset database to initial mock state
  app.post("/api/reset", (_req, res) => {
    writeDb(initialDatabase);
    res.json({ message: "Database reset to initial sample data successfully", data: initialDatabase });
  });

  // GET /api/products (with optional query filters)
  app.get("/api/products", (req, res) => {
    const db = readDb();
    let products = [...db.products];

    const { search, category, stockStatus, sortBy, sortOrder } = req.query;

    if (search && typeof search === "string") {
      const q = search.toLowerCase().trim();
      products = products.filter(
        (p) => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
      );
    }

    if (category && typeof category === "string" && category !== "All") {
      products = products.filter(
        (p) => p.category.toLowerCase() === category.toLowerCase()
      );
    }

    if (stockStatus && typeof stockStatus === "string") {
      if (stockStatus === "in-stock") {
        products = products.filter((p) => p.stock > 0);
      } else if (stockStatus === "out-of-stock") {
        products = products.filter((p) => p.stock === 0);
      } else if (stockStatus === "low-stock") {
        products = products.filter((p) => p.stock > 0 && p.stock <= 5);
      }
    }

    if (sortBy && typeof sortBy === "string") {
      const order = sortOrder === "desc" ? -1 : 1;
      if (sortBy === "price") {
        products.sort((a, b) => (a.price - b.price) * order);
      } else if (sortBy === "stock") {
        products.sort((a, b) => (a.stock - b.stock) * order);
      } else if (sortBy === "rating") {
        products.sort((a, b) => (a.rating - b.rating) * order);
      } else if (sortBy === "name") {
        products.sort((a, b) => a.name.localeCompare(b.name) * order);
      }
    }

    res.json(products);
  });

  // GET /api/products/:id
  app.get("/api/products/:id", (req, res) => {
    const id = parseInt(req.params.id, 10);
    const db = readDb();
    const product = db.products.find((p) => p.id === id);
    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }
    res.json(product);
  });

  // POST /api/products
  app.post("/api/products", (req, res) => {
    const { name, category, price, stock, rating, image } = req.body;

    if (!name || typeof name !== "string" || !name.trim()) {
      return res.status(400).json({ error: "Product name is required" });
    }
    if (!category || typeof category !== "string") {
      return res.status(400).json({ error: "Category is required" });
    }
    const numPrice = Number(price);
    if (isNaN(numPrice) || numPrice <= 0) {
      return res.status(400).json({ error: "Price must be a positive number greater than 0" });
    }
    const numStock = Number(stock);
    if (isNaN(numStock) || numStock < 0 || !Number.isInteger(numStock)) {
      return res.status(400).json({ error: "Stock must be a non-negative integer" });
    }
    const numRating = Number(rating ?? 4.0);
    if (isNaN(numRating) || numRating < 0 || numRating > 5) {
      return res.status(400).json({ error: "Rating must be between 0 and 5" });
    }

    const db = readDb();
    const nextId = db.products.length > 0 ? Math.max(...db.products.map((p) => p.id)) + 1 : 1;

    const newProduct = {
      id: nextId,
      name: name.trim(),
      category: category.trim(),
      price: numPrice,
      stock: numStock,
      rating: parseFloat(numRating.toFixed(1)),
      image: image?.trim() || "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80"
    };

    db.products.push(newProduct);
    writeDb(db);

    res.status(201).json(newProduct);
  });

  // PUT /api/products/:id
  app.put("/api/products/:id", (req, res) => {
    const id = parseInt(req.params.id, 10);
    const { name, category, price, stock, rating, image } = req.body;

    const db = readDb();
    const productIndex = db.products.findIndex((p) => p.id === id);
    if (productIndex === -1) {
      return res.status(404).json({ error: "Product not found" });
    }

    if (name !== undefined && (!name || typeof name !== "string" || !name.trim())) {
      return res.status(400).json({ error: "Product name cannot be empty" });
    }
    if (price !== undefined) {
      const numPrice = Number(price);
      if (isNaN(numPrice) || numPrice <= 0) {
        return res.status(400).json({ error: "Price must be a positive number greater than 0" });
      }
    }
    if (stock !== undefined) {
      const numStock = Number(stock);
      if (isNaN(numStock) || numStock < 0 || !Number.isInteger(numStock)) {
        return res.status(400).json({ error: "Stock must be a non-negative integer" });
      }
    }
    if (rating !== undefined) {
      const numRating = Number(rating);
      if (isNaN(numRating) || numRating < 0 || numRating > 5) {
        return res.status(400).json({ error: "Rating must be between 0 and 5" });
      }
    }

    const existing = db.products[productIndex];
    const updatedProduct = {
      ...existing,
      name: name !== undefined ? name.trim() : existing.name,
      category: category !== undefined ? category.trim() : existing.category,
      price: price !== undefined ? Number(price) : existing.price,
      stock: stock !== undefined ? Number(stock) : existing.stock,
      rating: rating !== undefined ? parseFloat(Number(rating).toFixed(1)) : existing.rating,
      image: image !== undefined && image.trim() ? image.trim() : existing.image
    };

    db.products[productIndex] = updatedProduct;
    writeDb(db);

    res.json(updatedProduct);
  });

  // DELETE /api/products/:id
  app.delete("/api/products/:id", (req, res) => {
    const id = parseInt(req.params.id, 10);
    const db = readDb();
    const initialLen = db.products.length;
    db.products = db.products.filter((p) => p.id !== id);

    if (db.products.length === initialLen) {
      return res.status(404).json({ error: "Product not found" });
    }

    writeDb(db);
    res.json({ message: "Product deleted successfully", id });
  });

  // GET /api/orders
  app.get("/api/orders", (req, res) => {
    const db = readDb();
    let orders = [...db.orders];
    const { search, status, sortBy, sortOrder } = req.query;

    if (search && typeof search === "string") {
      const q = search.toLowerCase().trim();
      orders = orders.filter(
        (o) =>
          o.customer.toLowerCase().includes(q) ||
          o.id.toString().includes(q) ||
          (o.email && o.email.toLowerCase().includes(q))
      );
    }

    if (status && typeof status === "string" && status !== "All") {
      orders = orders.filter(
        (o) => o.status.toLowerCase() === status.toLowerCase()
      );
    }

    if (sortBy === "date") {
      orders.sort((a, b) => {
        const diff = new Date(b.date).getTime() - new Date(a.date).getTime();
        return sortOrder === "asc" ? -diff : diff;
      });
    } else if (sortBy === "total") {
      const order = sortOrder === "asc" ? 1 : -1;
      orders.sort((a, b) => (a.total - b.total) * order);
    } else {
      // Default: newest first
      orders.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    }

    res.json(orders);
  });

  // GET /api/orders/:id
  app.get("/api/orders/:id", (req, res) => {
    const id = parseInt(req.params.id, 10);
    const db = readDb();
    const order = db.orders.find((o) => o.id === id);
    if (!order) {
      return res.status(404).json({ error: "Order not found" });
    }
    res.json(order);
  });

  // POST /api/orders
  app.post("/api/orders", (req, res) => {
    const { customer, email, itemsDetail, status, total, items } = req.body;
    if (!customer || typeof customer !== "string" || !customer.trim()) {
      return res.status(400).json({ error: "Customer name is required" });
    }

    const db = readDb();
    const nextId = db.orders.length > 0 ? Math.max(...db.orders.map((o) => o.id)) + 1 : 1001;

    const calculatedTotal = total || (itemsDetail ? itemsDetail.reduce((sum, item) => sum + item.price * item.quantity, 0) : 0);
    const calculatedItemsCount = items || (itemsDetail ? itemsDetail.reduce((sum, item) => sum + item.quantity, 0) : 1);

    const newOrder = {
      id: nextId,
      customer: customer.trim(),
      email: email?.trim() || `${customer.toLowerCase().replace(/\s+/g, ".")}@example.com`,
      date: new Date().toISOString().split("T")[0],
      status: status || "Processing",
      total: calculatedTotal,
      items: calculatedItemsCount,
      itemsDetail: itemsDetail || []
    };

    db.orders.unshift(newOrder);
    writeDb(db);

    res.status(201).json(newOrder);
  });

  // PUT /api/orders/:id
  app.put("/api/orders/:id", (req, res) => {
    const id = parseInt(req.params.id, 10);
    const { status, customer } = req.body;

    const db = readDb();
    const orderIndex = db.orders.findIndex((o) => o.id === id);
    if (orderIndex === -1) {
      return res.status(404).json({ error: "Order not found" });
    }

    if (status) {
      db.orders[orderIndex].status = status;
    }
    if (customer) {
      db.orders[orderIndex].customer = customer;
    }

    writeDb(db);
    res.json(db.orders[orderIndex]);
  });

  // GET /api/dashboard/stats
  app.get("/api/dashboard/stats", (_req, res) => {
    const db = readDb();
    const products = db.products;
    const orders = db.orders;

    const totalProducts = products.length;
    const totalOrders = orders.length;
    const totalRevenue = orders
      .filter((o) => o.status !== "Cancelled")
      .reduce((acc, curr) => acc + curr.total, 0);

    const outOfStockProducts = products.filter((p) => p.stock === 0);
    const outOfStockCount = outOfStockProducts.length;
    const lowStockCount = products.filter((p) => p.stock > 0 && p.stock <= 5).length;

    // Calculate product sales count from orders
    const salesMap = {};

    products.forEach((p) => {
      salesMap[p.id] = { unitsSold: 0, revenue: 0, product: p };
    });

    orders.forEach((o) => {
      if (o.status === "Cancelled") return;
      if (o.itemsDetail && o.itemsDetail.length > 0) {
        o.itemsDetail.forEach((item) => {
          if (salesMap[item.productId]) {
            salesMap[item.productId].unitsSold += item.quantity;
            salesMap[item.productId].revenue += item.price * item.quantity;
          }
        });
      }
    });

    // Top 5 products based on sales
    const productSalesArray = Object.values(salesMap);
    // If some products have 0 sales in sample orders, give them reasonable rank
    productSalesArray.sort((a, b) => b.unitsSold - a.unitsSold || b.revenue - a.revenue);
    const top5Products = productSalesArray.slice(0, 5).map((item) => ({
      id: item.product.id,
      name: item.product.name,
      category: item.product.category,
      price: item.product.price,
      stock: item.product.stock,
      rating: item.product.rating,
      image: item.product.image,
      unitsSold: item.unitsSold,
      revenue: item.revenue
    }));

    // Category distribution
    const categoryStats = {};
    products.forEach((p) => {
      if (!categoryStats[p.category]) {
        categoryStats[p.category] = { count: 0, value: 0 };
      }
      categoryStats[p.category].count += 1;
      categoryStats[p.category].value += p.price * p.stock;
    });

    // Recent orders preview
    const recentOrders = [...orders].slice(0, 5);

    res.json({
      totalProducts,
      totalOrders,
      totalRevenue,
      outOfStockCount,
      lowStockCount,
      top5Products,
      categoryStats: Object.keys(categoryStats).map((cat) => ({
        category: cat,
        count: categoryStats[cat].count,
        inventoryValue: categoryStats[cat].value
      })),
      recentOrders
    });
  });

  // ---------------- VITE / STATIC SERVING ----------------
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
