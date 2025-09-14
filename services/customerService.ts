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
    limit = 100,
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
    console.error('Failed to fetch customer:', error);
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
  try {
    const response = await api.post(`${API_VERSION}/customer/create-customer`, customerData);
    return response.data;
  } catch (error: any) {
    // Log semua informasi error
    console.error('API Error:', error);

    // Kalau error dari Axios, tampilkan response-nya juga
    if (error.response) {
      console.error('Response data:', error.response.data);
      console.error('Status:', error.response.status);
      console.error('Headers:', error.response.headers);
    } else if (error.request) {
      console.error('No response received:', error.request);
    } else {
      console.error('Error message:', error.message);
    }

    // Optional: throw lagi biar bisa ditangani di komponen yang pakai fungsi ini
    throw error;
  }
};


export const updateCustomer = async (cust_id: number, customerData: Partial<Customer>) => {
  const response = await api.put(`${API_VERSION}/customer/update-customer/${cust_id}`, customerData);
  return response.data;
};


