// hooks/useRiwayat.ts

import { useInfiniteQuery } from '@tanstack/react-query';
import { getRiwayat } from '../services/riwayatService';


export const useRiwayat = () => {
  return useInfiniteQuery({
    queryKey: ['riwayat'],
    queryFn: getRiwayat,
    getNextPageParam: (lastPage) => {
      return lastPage.hasNextPage ? lastPage.nextPage : undefined;
    },
  });
};
