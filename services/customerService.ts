// services/customer.ts
import api, { API_VERSION } from '../lib/axios';
import { Customer } from '../types/customer';

export const getCustomers = async (
  params: {
    cust_id?: string;
    card_no?: string;
    cust_name?: string;
    page?: number;
    limit?: number;
  } = {}
) => {
  const {
    cust_id = '',
    card_no = '',
    cust_name = '',
    page = 1,
    limit = 20,
  } = params;

  try {
    const response = await api.get(
      `${API_VERSION}/customer`,
      {
        params: {
          cust_id,
          card_no,
          cust_name,
          page,
          limit,
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error('Failed to fetch customers:', error);
    throw error;
  }
};


export const getCustomerById = async (cust_id: string) => {
  try {
    const response = await api.get(
      `${API_VERSION}/customer`,
      {
        params: { cust_id },
      }
    );
    return response.data;
  } catch (error) {
    console.error(`Failed to fetch customer with ID ${cust_id}:`, error);
    throw error;
  }
};


export const createCustomer = async (customerData: Omit<Customer, 'cust_id'>) => {
  const response = await api.post(`${API_VERSION}/customers`, customerData);
  return response.data;
};

export const updateCustomer = async (cust_id: number, customerData: Partial<Customer>) => {
  const response = await api.put(`${API_VERSION}/customers/${cust_id}`, customerData);
  return response.data;
};


