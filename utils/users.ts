// utils/users.ts
export const getInitials = (name: string | null | undefined): string => {
  if (!name || typeof name !== 'string') {
    return '??';
  }
  
  const names = name.trim().split(' ');
  if (names.length === 0) return '??';
  
  if (names.length === 1) {
    return names[0].charAt(0).toUpperCase();
  }
  
  return (names[0].charAt(0) + names[names.length - 1].charAt(0)).toUpperCase();
};