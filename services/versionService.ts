import api, { API_VERSION } from "../lib/axios";

export const getLastVersionApp = async () => {

  try {
    const response = await api.get(`${API_VERSION}/appsetting`);
    return response;
  } catch (error) {
    console.error('❌ Gagal getLastVersionApp:', error);
    throw error; // penting: lempar lagi supaya React Query tahu ini gagal
  }
};
