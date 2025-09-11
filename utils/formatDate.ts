export   const formatDate = (dateString : string) => {
    const options = { day: 'numeric', month: 'long', year: 'numeric' };
    return new Date(dateString).toLocaleDateString('id-ID', options);
  };



  export const formatDateIndonesia = (dateString: string): string => {
  const date = new Date(dateString);
  
  // Options untuk format hari
  const dayOptions: Intl.DateTimeFormatOptions = { 
    weekday: 'long' 
  };
  
  // Options untuk format tanggal
  const dateOptions: Intl.DateTimeFormatOptions = {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  };

  const dayName = date.toLocaleDateString('id-ID', dayOptions);
  const formattedDate = date.toLocaleDateString('id-ID', dateOptions);

  return `${dayName}, ${formattedDate}`;
};

// Contoh penggunaan:
// formatDate("2023-08-12") => "Jumat, 12 Agustus 2023"


 export const simplyFormatDate = (date: Date) => {
        return date.toISOString().split('T')[0]
    }