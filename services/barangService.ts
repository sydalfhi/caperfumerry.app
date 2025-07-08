import api, { API_VERSION } from '../lib/axios';
import { Kategori } from '../types/KategoryType';

interface GetBarangListParams {
  pageParam?: number;
  wareCode: string; 
}

export const getBarangKategori = async ({

  pageParam = 1,
  wareCode 
})  => {
  const response = await api.get(`${API_VERSION}/barang/list-kategori`, {
       params: {
      ware_code: wareCode,
      page: pageParam
      
    }
  });
  return response.data;
};

export const getBarangList = async ({
  pageParam = 1,
  wareCode
}: GetBarangListParams): Promise<any> => {
  const response = await api.get(`${API_VERSION}/barang/list-barang`, {
    params: {
      ware_code: wareCode,
      page: pageParam
    }
  });

  return {
    data: response.data.data,
    currentPage: pageParam,
    nextPage: response.data.nextPage,
    hasNextPage: response.data.hasNextPage,
    totalItems: response.data.totalItems
  };
};