import { axiosService } from "../api/axiosService.js";

// Re-export apiService as the primary service interface for pages and components
export const apiService = axiosService;
export default apiService;
