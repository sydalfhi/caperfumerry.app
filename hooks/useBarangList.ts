import { useInfiniteQuery } from "@tanstack/react-query";
import api, { API_VERSION } from "../lib/axios";
export const useBarangList = (
  wareCode: string,
  kategoriId?: string | null,
  id_where_get_from_scan?: string,
  searchQuery?: string
) => {
  return useInfiniteQuery({
    queryKey: [
      "barangList",
      wareCode,
      kategoriId,
      id_where_get_from_scan,
      searchQuery,
    ],
    queryFn: async ({ pageParam = 1 }) => {
      const response = await api.get(`${API_VERSION}/barang/list-barang`, {
        params: {
          ware_code: wareCode,
          page: pageParam,
          limit: id_where_get_from_scan ? 1 : 100,
          cat_code: kategoriId,
          barcode: id_where_get_from_scan || "", // ⬅️ ini penting
          mtrl_name: searchQuery || "", // ⬅️ ini penting
        },
      });

      return {
        items: response.data.data,
        currentPage: response.data.metadata.pagination.page,
        totalPages: response.data.metadata.pagination.total_page,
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
