import { useQuery } from "@tanstack/react-query";
import { getFreeItems } from "../services/freeItemsService";
import { FreeItemsType } from "../types/FreeItemsType";

export const useFreeItems = () => {
  return useQuery<FreeItemsType>({
    queryKey: ['freeItems'], 
    queryFn: () => getFreeItems(),

  });
};

