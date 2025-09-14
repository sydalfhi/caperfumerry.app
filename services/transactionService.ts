import api, { API_VERSION } from "../lib/axios";

export const getTodayTransaction = async (params: { wareCode: string }) => {

  const response = await api.get(`${API_VERSION}/transaksi/total-transaksi-harian` ,{
      params: {
      ware_code: params.wareCode,
    }
  });
  return response;
};