import api from '@/lib/axios';

export const getTransactionById = async (id: string) => {
  const response = await api.get(`/transactions/${id}`);
  return response.data;
};

export const createTransaction = async (payload: any) => {
  const response = await api.post('/transactions', payload);
  return response.data;
};
