import { apiClient } from './apiClient';

export interface OrderItem {
    productId: string;
    quantity: number;
    price: number;
    name: string;
}

export interface OrderData {
    items: OrderItem[];
    totalAmount: number;
    deliveryFee: number;
    addressId: string;
    paymentMethod: string;
}

export interface OrderResponse {
    _id: string;
    orderId: string;
    status: string;
    createdAt: string;
}

export const orderService = {
    placeOrder: async (orderData: OrderData): Promise<OrderResponse> => {
        // Mocking the API response for now since /food-commerce/orders might not exist
        // In a real scenario, this would call apiClient('/food-commerce/orders', { method: 'POST', body: JSON.stringify(orderData) })
        console.log('Placing order with data:', orderData);

        // Simulating a delay
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Return mock response
        return {
            _id: 'mock_id_' + Math.random().toString(36).substr(2, 9),
            orderId: 'ORD-' + Math.floor(100000 + Math.random() * 900000),
            status: 'PENDING',
            createdAt: new Date().toISOString()
        };
    }
};
