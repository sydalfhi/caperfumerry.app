
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import api, { API_VERSION } from "../lib/axios";
import { getRiwayat, getTransactionDetail } from "../services/riwayatService";



export const useRiwayat = (wareCode: string ,) => {
  return useInfiniteQuery({
    queryKey: ['riwayat', wareCode],
    queryFn: ({ pageParam = 1 }) => getRiwayat({ pageParam, wareCode }),
    getNextPageParam: (lastPage) => {
      return lastPage.currentPage < lastPage.totalPages 
        ? lastPage.currentPage + 1 
        : undefined;
    },
    initialPageParam: 1,
    enabled: !!wareCode // supaya tidak jalan sebelum wareCode ada
  });
};



export const useTransactionDetail = (wareCode: string,transactionId: string) => {  

  return useQuery({
    queryKey: ['transactionDetail', wareCode, transactionId],
    queryFn: () => getTransactionDetail({
      wareCode,
      outgoing_no: transactionId
    }),
    enabled: !!wareCode && !!transactionId
  });
};


// last five transaction

export const useLastFiveTransaction = (wareCode: string) => {
  return useQuery({
    queryKey: ['lastFiveTransaction', wareCode],
    queryFn: async () => {
      const response = await api.get(`${API_VERSION}/transaksi/riwayat-transaksi`, {
        params: {
          ware_code: wareCode,
          page: 1,
          limit: 5
        }
      });
      return response.data.data;
    },
    enabled: !!wareCode
  });
};