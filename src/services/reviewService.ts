import { apiClient } from './apiClient';

export interface Review {
    _id: string;
    rating: number;
    description: string;
    productId: string;
    customerId: string;
    sellerId: string;
    images: string[];
    videos: string[];
    revRatingNo: string;
    createdAt: string;
}

export interface RatingDistribution {
    rating: number;
    count: number;
    percentage: number;
}

export const reviewService = {
    getReviewsByProductId: async (productId: string, page = 1, limit = 10): Promise<{ reviews: Review[], total: number }> => {
        return apiClient(`/reviews/product/${productId}?page=${page}&limit=${limit}`);
    },

    getProductRatingDistribution: async (productId: string): Promise<RatingDistribution[]> => {
        return apiClient(`/reviews/product/${productId}/percentage`);
    },

    getProductOverallRating: async (productId: string): Promise<{ averageRating: number, totalReviews: number }> => {
        return apiClient(`/reviews/product/${productId}/rating`);
    },

    submitReview: async (reviewData: FormData): Promise<Review> => {
        return apiClient('/reviews', {
            method: 'POST',
            body: reviewData,
            // Don't set Content-Type header manually when sending FormData, 
            // the browser will do it with the correct boundary.
            headers: {}
        });
    }
};
