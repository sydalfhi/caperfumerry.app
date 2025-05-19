
Service mengatur alur logika aplikasi: misalnya, hitung total transaksi, gabung data dari dua repo, validasi, dsb.

[UI / Page / Hook]
   ↓
[Service]  ← logika aplikasi
   ↓
[Repository] ← komunikasi data mentah
   ↓
[Axios (lib)] ← API server


contoh

// lib/axios.ts
import axios from 'axios';

const api = axios.create({
  baseURL: 'https://api.example.com', // Ganti dengan baseURL API kamu
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;


=============================================
// repositories/transactionRepository.ts 
import api from '@/lib/axios';

export const getTransactionById = async (id: string) => {
  const response = await api.get(`/transactions/${id}`);
  return response.data;
};

========================================================

// utils/formatCurrency.ts
export const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
  }).format(value);
};



========================================================
// services/transactionService.ts 

import { getTransactionById } from '@/repositories/transactionRepository';
import { formatCurrency } from '@/utils/formatCurrency';

export const getFormattedTransaction = async (id: string) => {
  const raw = await getTransactionById(id);

  return {
    ...raw,
    totalFormatted: formatCurrency(raw.total),
    createdAtFormatted: new Date(raw.createdAt).toLocaleString('id-ID'),
  };
};


JADI DATA YANG DI RETURNKAN LANGSUNG BERFORMAT RUPIAH
