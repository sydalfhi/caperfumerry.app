// hooks/useBarangList.ts

import { useInfiniteQuery } from '@tanstack/react-query';
import { getBarangList } from '../services/barangService';

export const useBarangList = () => {
  return useInfiniteQuery({
    queryKey: ['barangList'],
    queryFn: getBarangList,
    getNextPageParam: (lastPage) => {
      return lastPage.hasNextPage ? lastPage.nextPage : undefined;
    },
  });
};
