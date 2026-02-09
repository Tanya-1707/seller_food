import { apiClient } from './apiClient';

export interface Category {
    _id: string;
    name: string;
    image?: string;
    isActive: boolean;
}

export interface Product {
    _id: string;
    name: string;
    description?: string;
    price: number;
    image?: string;
    isVeg: boolean;
    rating?: number;
    reviewCount?: number;
    preparationTime?: string;
    category?: string;
    seller?: any;
}

export const foodService = {
    getCategories: async (): Promise<Category[]> => {
        return apiClient('/food-commerce/categories');
    },

    getProducts: async (filters: any = {}): Promise<Product[]> => {
        const queryParams = new URLSearchParams(filters).toString();
        return apiClient(`/food-commerce/products?${queryParams}`);
    },

    getProductById: async (id: string): Promise<Product> => {
        return apiClient(`/food-commerce/products/${id}`);
    },

    getProductsWithDeals: async (page = 1, limit = 10): Promise<Product[]> => {
        const response = await apiClient(`/e-commerce/products/with-deals?page=${page}&limit=${limit}`);
        return response.data.data; // Adapting to the nested response structure
    }
};
