// services/barang.ts
import api, { API_VERSION } from "../lib/axios";

// Ambil daftar kategori barang

export const getRiwayat = async ({
  pageParam = 1,
  wareCode,
  startDate,
  endDate,
}: {
  pageParam?: number;
  wareCode: string;
  startDate?: Date | null;
  endDate?: Date | null;
}) => {
  const params: Record<string, any> = {
    ware_code: wareCode,
    page: pageParam,
  };

  // Gunakan nama parameter sesuai dengan backend: tgl_awal & tgl_akhir
  if (startDate) {
    params.tgl_awal = startDate.toISOString().split("T")[0]; // Format: YYYY-MM-DD
  }

  if (endDate) {
    params.tgl_akhir = endDate.toISOString().split("T")[0]; // Format: YYYY-MM-DD
  }

  // console.info(params);

  const response = await api.get(`${API_VERSION}/transaksi/riwayat-transaksi`, {
    params,
  });

  return response.data;
  // return {
  //   items: response.data.data,
  //   currentPage: response.data.metadata.pagination.page,
  //   totalPages: response.data.metadata.pagination.total_page,
  // };
};

// services/transactionService.ts

export const getTransactionDetail = async (params: {
  wareCode: string;
  outgoing_no: string;
}) => {
  const response = await api.get(
    `${API_VERSION}/transaksi/detail-riwayat-transaksi`,
    {
      params: {
        ware_code: params.wareCode,
        outgoing_no: params.outgoing_no,
      },
    }
  );

  return response;
};
