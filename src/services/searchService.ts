import { apiClient } from './apiClient';

export interface SearchSuggestion {
    text: string;
    score: number;
    type: string;
    metadata: {
        name: string;
        categoryHierarchy?: {
            category: string;
        };
    };
}

export interface SearchResult {
    total: number;
    items: any[];
    facets: any;
    page: number;
    limit: number;
}

export const searchService = {
    getSuggestions: async (query: string): Promise<SearchSuggestion[]> => {
        if (!query.trim()) return [];
        return apiClient(`/search/suggestions?q=${encodeURIComponent(query)}`);
    },

    executeSearch: async (query: string, page = 1, limit = 20): Promise<SearchResult> => {
        return apiClient(`/search?q=${encodeURIComponent(query)}&page=${page}&limit=${limit}`);
    },

    advancedFilter: async (query: string, filters: any): Promise<SearchResult> => {
        return apiClient(`/search/filter?q=${encodeURIComponent(query)}`, {
            method: 'POST',
            body: JSON.stringify(filters),
        });
    }
};
