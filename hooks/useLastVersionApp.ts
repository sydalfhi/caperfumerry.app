// src/hooks/useLastVersionApp.ts

import { useQuery } from '@tanstack/react-query';
import { getLastVersionApp } from '../services/versionService';

export const useLastVersionApp = () => {
  return useQuery({
    queryKey: ['appSetting', 'lastVersion'],
    queryFn: () => getLastVersionApp(),
    staleTime: 1000 * 60 * 5, // cache selama 5 menit
    refetchOnWindowFocus: false,
  });
};
