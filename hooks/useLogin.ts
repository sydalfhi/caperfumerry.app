import { useMutation } from '@tanstack/react-query';

import { useAuthStore } from '../store/authStore';
import api, { API_VERSION } from '../lib/axios';


interface LoginData {
  username: string;
  password: string;
}

interface LoginResponse {
  success: boolean;
  message: string;
  data?: {
    token: string;
    user: any;
  };
}

export const useLogin = () => {
  const { setToken, setUser } = useAuthStore();

  return useMutation<LoginResponse, Error, LoginData>({
    mutationFn: async (loginData) => {
      const formData = new URLSearchParams();
      formData.append('username', loginData.username);
      formData.append('password', loginData.password);

      const response = await api.post(
        `${API_VERSION}/login`,
        formData,
        {
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
        }
      );


      return response.data;
    },
    onSuccess: (data) => {
      if (data.success && data.data) {
        setToken(data.data.token);
        setUser(data.data.user);
      }
    },
  });
};