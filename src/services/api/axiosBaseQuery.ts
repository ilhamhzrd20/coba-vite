import type { AxiosError, AxiosRequestConfig, AxiosResponse } from "axios";
import { tokenStore } from "../auth/tokenService";
import axios from "axios";
import type { BaseQueryFn } from "@reduxjs/toolkit/query";
import ErrorNotif from "../error/ErrorNotif";

type AxiosBaseQueryArgs = {
  url: string;
  method: AxiosRequestConfig["method"];
  data?: AxiosRequestConfig["data"];
  params?: AxiosRequestConfig["params"];
  headers?: AxiosRequestConfig["headers"];
};

type AxiosBaseQueryError = {
  status?: number;
  data?: unknown;
};

export const axiosBaseQuery =
  ({
    baseUrl = "",
    responseType = "json",
  }: {
    baseUrl?: string;
    responseType?: AxiosRequestConfig["responseType"];
  }): BaseQueryFn<AxiosBaseQueryArgs, unknown, AxiosBaseQueryError> =>
  async ({ url, method, data, params, headers }: any) => {
    try {
      const token = tokenStore.get();

      const config: AxiosRequestConfig = {
        url: baseUrl + url,
        method,
        data,
        params,
        responseType,
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
          ...headers,
        },
      };

      const response: AxiosResponse = await axios(config);

      return {
        data: {
          status: response.status,
          content: response.data,
        },
      };
    } catch (error) {
      const err = error as AxiosError;
      const status = err.response?.status;
      const errData = err.response?.data;

      const message =
        typeof errData === "string"
          ? errData
          : (errData as any)?.message ?? undefined;

      ErrorNotif(status, url, message);

      return {
        error: {
          status,
          data: errData,
        },
      };
    }
  };
