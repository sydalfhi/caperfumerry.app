import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { createCustomer, getCustomerById, getCustomers, updateCustomer } from '../services/customerService';
import { Customer } from '../types/customer';

export const useCustomers = (params?: {
  cust_id?: string;
  card_no?: string;
  cust_name?: string;
  page?: number;
  limit?: number;
}) => {
  return useQuery<Customer>({
    queryKey: ['customers', params], 
    queryFn: () => getCustomers(params),
    // keepPreviousData: true,
  });
};



export const useCustomerById = (cust_id: any) => {
  return useQuery<Customer>({
    queryKey: ['customer', cust_id],
    queryFn: () => getCustomerById(cust_id),
    enabled: !!cust_id, 
  });
};



export const useCreateCustomer = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createCustomer,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['customers'] });
    },
  });
};

export const useUpdateCustomer = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<Customer> }) => 
      updateCustomer(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['customers'] });
      queryClient.invalidateQueries({ queryKey: ['customer'] });
    },
  });
};

