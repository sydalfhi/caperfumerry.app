// hooks/useBarangKategori.ts
import { useQuery } from '@tanstack/react-query';
import { getBarangKategori } from '../services/barangService';

export const useBarangKategori = () => {
  return useQuery({
    queryKey: ['barangKategori'],
    queryFn: getBarangKategori,
  });
};
