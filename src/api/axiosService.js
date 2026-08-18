import axiosInstance from "./axiosInstance.js";

export const axiosService = {
  // Products
  async getProducts(params) {
    const response = await axiosInstance.get("/products", { params });
    return response.data;
  },

  async getProductById(id) {
    const response = await axiosInstance.get(`/products/${id}`);
    return response.data;
  },

  async createProduct(data) {
    const response = await axiosInstance.post("/products", {
      ...data,
      price: Number(data.price),
      stock: Number(data.stock),
      rating: Number(data.rating),
    });
    return response.data;
  },

  async updateProduct(id, data) {
    const payload = { ...data };
    if (data.price !== undefined) payload.price = Number(data.price);
    if (data.stock !== undefined) payload.stock = Number(data.stock);
    if (data.rating !== undefined) payload.rating = Number(data.rating);

    const response = await axiosInstance.put(`/products/${id}`, payload);
    return response.data;
  },

  async deleteProduct(id) {
    const response = await axiosInstance.delete(`/products/${id}`);
    return response.data;
  },

  // Orders
  async getOrders(params) {
    const response = await axiosInstance.get("/orders", { params });
    return response.data;
  },

  async getOrderById(id) {
    const response = await axiosInstance.get(`/orders/${id}`);
    return response.data;
  },

  async createOrder(data) {
    const response = await axiosInstance.post("/orders", data);
    return response.data;
  },

  async updateOrderStatus(id, status) {
    const response = await axiosInstance.put(`/orders/${id}`, { status });
    return response.data;
  },

  // Dashboard Stats
  async getDashboardStats() {
    const response = await axiosInstance.get("/dashboard/stats");
    return response.data;
  },

  // Reset demo data
  async resetDatabase() {
    const response = await axiosInstance.post("/reset");
    return response.data;
  },
};
