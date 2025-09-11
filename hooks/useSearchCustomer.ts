import { useQuery } from '@tanstack/react-query';

import { debounce } from '../utils/debounce';
import api, { API_VERSION } from '../lib/axios';

interface Customer {
  cust_id: number;
  nama_customer: string;
  alamat: string;
  phone: string;
  city: string;
  total_point: number;
}

// Fungsi search dengan debounce internal
const searchCustomers = debounce(async (query: string) => {
  if (query.length < 3) return [];
  
  const response = await api.get(`${API_VERSION}/customer/select-customer`, {
    params: {
      cust_name: query
    }
  });
  
  return response.data?.response || [];
}, 500); // 500ms debounce

export const useSearchCustomer = (searchQuery: string) => {
  return useQuery<Customer[]>({
    queryKey: ['customers', searchQuery],
    queryFn: () => searchCustomers(searchQuery),
    enabled: searchQuery.length >= 3,
    staleTime: 1000 * 60 * 5 // 5 menit
  });
};