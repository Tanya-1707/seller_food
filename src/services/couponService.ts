import { apiClient } from './apiClient';

export interface Coupon {
    _id: string;
    code: string;
    discountValue: number;
    discountType: 'PERCENTAGE' | 'FIXED';
    description?: string;
    sellerId?: string;
    minOrderValue?: number;
    maxDiscountAmount?: number;
    expiryDate?: string;
}

export interface CouponValidationResult {
    isValid: boolean;
    discountAmount: number;
    message: string;
}

export const couponService = {
    getCoupons: async (page = 1, limit = 10): Promise<Coupon[]> => {
        // Fetching from seller-specific or general coupons
        // Using /seller/influencer-coupons as a proxy for available coupons if needed, 
        // or a general user endpoint if it existed.
        // For now, let's use the seller one as a placeholder or check for a user listing.
        try {
            const response = await apiClient(`/seller/influencer-coupons?page=${page}&limit=${limit}`);
            return response.data; // Assuming it returns an array of coupons
        } catch (error) {
            console.error('Failed to fetch coupons:', error);
            return [];
        }
    },

    validateCoupon: async (code: string, cartTotal: number, userId: string): Promise<CouponValidationResult> => {
        return apiClient('/user/influencer-coupons/validate', {
            method: 'POST',
            body: JSON.stringify({ code, cartTotal, userId }),
        });
    },

    applyCoupon: async (code: string, orderId: string, cartTotal: number): Promise<any> => {
        return apiClient('/user/influencer-coupons/apply', {
            method: 'POST',
            body: JSON.stringify({ code, orderId, cartTotal }),
        });
    }
};
