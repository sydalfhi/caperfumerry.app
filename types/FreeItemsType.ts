export interface FreeItemsType {
  id?: string | number; 
  mtrl_code: string;
  mtrl_name: string;
  mtrl_category: string;
  size?: string; 
  mtrl_code_bonus? : string | number;
  outgoing_qty_bonus?: number;
  mtrl_name_bonus?: string;
}
