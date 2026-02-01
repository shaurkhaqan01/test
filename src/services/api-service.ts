import type { AxiosError } from "axios";
import axios from "axios";
import {
  ApiError,
  ApiResponse,
  CustomAxiosResponse,
} from "@/types/common/common-types";
import axiosInstance from "./base-api-service";

class ApiService {
  static async get<T, U = undefined>(
    url: string,
    params?: U
  ): Promise<ApiResponse<T>> {
    try {
      const response: CustomAxiosResponse<T> = await axiosInstance.get(url, {
        params,
      });
      return response.data;
    } catch (error) {
      throw new ApiError(error as AxiosError);
    }
  }

  static async post<T, U = undefined>(
    url: string,
    payload?: U
  ): Promise<ApiResponse<T>> {
    try {
      const response: CustomAxiosResponse<T> = await axiosInstance.post(
        url,
        payload
      );
      return response.data;
    } catch (error) {
      // Capture important details from AxiosError and pass them to ApiError
      if (axios.isAxiosError(error)) {
        // Add status code, response, and message for better debugging
        if (error.response) {
          return error.response;
        }
        throw new ApiError(error);
      }
      throw new Error("Unexpected error occurred");
    }
  }

  static async patch<T, U = undefined>(
    url: string,
    payload?: U
  ): Promise<ApiResponse<T>> {
    try {
      const response: CustomAxiosResponse<T> = await axiosInstance.patch(
        url,
        payload
      );
      return response.data;
    } catch (error) {
      // Capture important details from AxiosError and pass them to ApiError
      if (axios.isAxiosError(error)) {
        // Add status code, response, and message for better debugging
        if (error.response) {
          return error.response;
        }
        throw new ApiError(error);
      }
      throw new Error("Unexpected error occurred");
    }
  }
}

export default ApiService;
