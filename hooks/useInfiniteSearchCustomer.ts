import { useInfiniteQuery } from "@tanstack/react-query";
import api, { API_VERSION } from "../lib/axios";


export const useInfiniteSearchCustomer = (searchQuery: string = "") => {
    return useInfiniteQuery({
        queryKey: ['customers', searchQuery],
        queryFn: async ({ pageParam = 1 }) => {
            const query = searchQuery || "";
            if (query.length < 3) {
                return { data: [], nextPage: null };
            }

            try {
                const response = await api.get(`${API_VERSION}/customer/select-customer`, {
                    params: {
                        cust_name: query,
                        page: pageParam,
                        limit: 20
                    }
                });

                console.log('API Response:', response.data); // Debug

                const responseData = response?.data;
                const customers = responseData?.response || responseData?.data || [];
                
                const hasNext = responseData?.hasNext || responseData?.nextPage || false;

                return {
                    data: Array.isArray(customers) ? customers : [],
                    nextPage: hasNext ? pageParam + 1 : null
                };
            } catch (error) {
                console.error('Search error:', error);
                return { data: [], nextPage: null };
            }
        },
        getNextPageParam: (lastPage) => lastPage?.nextPage || null,
        enabled: (searchQuery || "").length >= 3,
        staleTime: 1000 * 60 * 5
    });
};