import { getSafeSession } from '@/hooks/use-session';
import { ApiResponse, CustomAxiosResponse } from '@/types/common/common-types';
import type { AxiosResponse } from 'axios';
import axios from 'axios';
import { signOut } from 'next-auth/react';

const baseURL = process.env.NEXT_PUBLIC_API_URL;

const axiosInstance = axios.create({
  baseURL,
  withCredentials: true, // To include cookies
});

// Axios request interceptor to add Authorization header
axiosInstance.interceptors.request.use(async (config) => {
  const session = await getSafeSession();
  if (session?.accessToken) {
    config.headers = config.headers ?? {};
    config.headers.Authorization = `Bearer ${session.accessToken}`;
  }
  return config;
});

// Axios response interceptor for handling 401 status
axiosInstance.interceptors.response.use(
  (response: AxiosResponse) => {
    // Create a new object that includes necessary AxiosResponse properties
    const transformedResponse: ApiResponse<any> = {
      data: response.data,
      status: response.status,
      message: response.statusText,
    };
    // Return the transformed response
    return {
      ...response,
      data: transformedResponse,
    } as CustomAxiosResponse<any>;
  },
  async (error) => {
    // Exclude auth endpoints from 401 handling
    const nonAuthEndpoints = ["/auth/login", "/auth/token-verification"];
    const requestUrl: string = error.config?.url || "";
    const isAuthEndpoint = nonAuthEndpoints.some((endpoint) =>
      requestUrl.includes(endpoint)
    );

    // Handle 401 error by signing out and redirecting to sign-in
    if (error.response?.status === 401 && !isAuthEndpoint) {
      await signOut({ callbackUrl: "/auth/sign-in" });
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
