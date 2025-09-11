import { useInfiniteQuery } from "@tanstack/react-query";
import api, { API_VERSION } from "../lib/axios";
export const useBarangList = (wareCode: string , kategoriId?: string | null) => {
  return useInfiniteQuery({
    queryKey: ['barangList', wareCode, kategoriId],
    queryFn: async ({ pageParam = 1 }) => {
      const response = await api.get(`${API_VERSION}/barang/list-barang`, {
        params: {
          ware_code: wareCode,
          page: pageParam,
          limit : 50,
          kategori_id : kategoriId
        }
      });

      return {
        items: response.data.data,
        currentPage: response.data.metadata.pagination.page,
        totalPages: response.data.metadata.pagination.total_page
      };
    },
    getNextPageParam: (lastPage) => {
      return lastPage.currentPage < lastPage.totalPages 
        ? lastPage.currentPage + 1 
        : undefined;
    },
    initialPageParam: 1,
  });
};