export interface Customer {
  card_no: string;
  cust_id?: number;
  cust_name: string;
  cust_nik: string;
  ktp_address: string;
  current_address: string;
  city_code: string;
  birth_date: string;
  birth_place: string;
  email: string;
  phone: string;
  sex: 'L' | 'P';
}