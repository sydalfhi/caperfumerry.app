// services/barang.ts
import api, { API_VERSION } from '../lib/axios';

// Ambil daftar kategori barang
export const getRiwayat = async () => {
  try {
      const response = await api.get(`${API_VERSION}/transaksi/riwayat-transaksi?ware_code=TK104`);
    return response.data;
  } catch (error) {
    console.error('Gagal mengambil kategori barang:', error);
    throw error;
  }
};

