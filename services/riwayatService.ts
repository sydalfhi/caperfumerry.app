// services/barang.ts
import api, { API_VERSION } from '../lib/axios';

// Ambil daftar kategori barang

export const getRiwayat = async ({ pageParam = 1, wareCode }: { pageParam?: number, wareCode: string }) => {
  const response = await api.get(`${API_VERSION}/transaksi/riwayat-transaksi`, {
    params: {
      ware_code: wareCode,
      page: pageParam
    }
  });

  return {
    items: response.data.data,
    currentPage: response.data.metadata.pagination.page,
    totalPages: response.data.metadata.pagination.total_page
  };
};

// services/transactionService.ts

export const getTransactionDetail = async (params: {
  wareCode: string;
  outgoing_no: string;
}) => {

  const response = await api.get(`${API_VERSION}/transaksi/detail-riwayat-transaksi`, {
    params: {
      ware_code: params.wareCode,
      outgoing_no: params.outgoing_no
    }
  });
  return response.data?.data;
};
