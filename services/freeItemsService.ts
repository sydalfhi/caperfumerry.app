import api, { API_VERSION } from "../lib/axios";

export const getFreeItems = async () => {
  const response = await api.get(`${API_VERSION}/barang/list-barang-gratis`,);
  return response.data?.data;
};
