// services/barang.ts
import api, { API_VERSION } from '../lib/axios';

// Ambil daftar kategori barang
export const getBarangKategori = async () => {
  try {
      const response = await api.get(`${API_VERSION}/barang/list-kategori?ware_code=TK104`);
    return response.data;
  } catch (error) {
    console.error('Gagal mengambil kategori barang:', error);
    throw error;
  }
};
// services/barang.ts

export const getBarangList = async ({ pageParam = 1 }) => {
  try {
    const response = await api.get(`${API_VERSION}/barang/list-barang?ware_code=TK104`, {
      params: { page: pageParam,},
    });
    
    return {
      data: response.data.data, // array barang
      nextPage: response.data.nextPage, // misal API kamu kasih info page selanjutnya
      hasNextPage: response.data.hasNextPage, // boolean
    };
  } catch (error) {
    console.error('Gagal mengambil List barang:', error);
    throw error;
  }
};

