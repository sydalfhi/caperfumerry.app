// src/hooks/useTransaction.ts
import { useMutation, useQuery } from '@tanstack/react-query';
import api, { API_VERSION } from '../lib/axios';
import { FreeItemsType } from '../types/FreeItemsType';
import { getTodayTransaction } from '../services/transactionService';

interface TransactionItem {
  mtrl_code_detail: string;
  outgoing_qty_detail: number;
  discount_detail?: string;
  discount_type_detail?: string;
}



interface TransactionData {
  outgoing_date: string;
  outgoing_type: string;
  outgoing_to: number;
  trans_payment: number;
  user: number;
  items: TransactionItem[];
  items_gratis: FreeItemsType[];
}

interface TransactionResponse {
  success: boolean;
  message: string;
  data?: any;
}

export const useTransaction = (wareCode: string) => {
  return useMutation<TransactionResponse, Error, TransactionData>({
    mutationFn: async (transactionData) => {
      
      const response = await api.post(
        `${API_VERSION}/transaksi/create-transaksi?ware_code=${wareCode}`,
        transactionData,
        {
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );
      return response.data;
    },
    onSuccess: (data) => {
      if (data.success) {
        // Handle successful transaction
        console.log('Transaction created successfully:', data);
        return data;
      }
    },
    onError: (error) => {
      console.error('Transaction error:', error);
    },
  });
};

type UseTodayTransactionProps = {
  wareCode: string;
  enabled?: boolean; // optional: bisa dipakai untuk kontrol kapan query dijalankan
};

export const useTodayTransaction = ({ wareCode, enabled = true }: UseTodayTransactionProps) => {

  
  return useQuery({
    queryKey: ['today-transaction', wareCode],
    queryFn: () => getTodayTransaction({ wareCode }),
    enabled: !!wareCode && enabled, // pastikan wareCode ada
    select: (res) => res.data, // optional: ambil hanya data-nya
  });
};
