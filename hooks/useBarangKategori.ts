// hooks/useBarangKategori.ts
import { useQuery } from '@tanstack/react-query';
import { getBarangKategori } from '../services/barangService';

export const useBarangKategori = (wareCode: string) => {
  return useQuery({
    queryKey: ['barangKategori', wareCode],
    queryFn: ({ pageParam }) => getBarangKategori({ pageParam, wareCode }),
  });
};
