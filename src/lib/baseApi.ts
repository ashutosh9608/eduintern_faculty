// src/lib/baseApi.ts

import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  BaseQueryFn,
  createApi,
  FetchArgs,
  fetchBaseQuery,
  FetchBaseQueryError,
} from "@reduxjs/toolkit/query/react";
import axios from "axios";

export const BASE_URL =
  process.env.EXPO_PUBLIC_API_BASE_URL || "http://10.84.56.54:3000/api";

console.log(`🚀 [BaseApi Initialized] Base URL: ${BASE_URL}`);

// ==========================================
// Axios Instance (cacheLessApi)
// ==========================================
export const cacheLessApi = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});

cacheLessApi.interceptors.request.use(
  async (config) => {
    if (config.url && config.url.startsWith("/")) {
      config.url = config.url.substring(1);
    }

    const token =
      (await AsyncStorage.getItem("token")) ||
      (await AsyncStorage.getItem("accessToken"));

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      config.headers.Cookie = `eduintern_token=${token}`;
    }

    console.log(
      `🌐 [Axios Request] [${(config.method || "GET").toUpperCase()}] ${config.baseURL}/${config.url}`,
      {
        params: config.params,
        data: config.data,
        hasToken: !!token,
      }
    );

    return config;
  },
  (error) => {
    console.error("❌ [Axios Request Error]:", error);
    return Promise.reject(error);
  }
);

cacheLessApi.interceptors.response.use(
  (response) => {
    console.log(
      `✅ [Axios Response] [${(response.config.method || "GET").toUpperCase()}] ${response.config.url} (Status: ${response.status}):`,
      response.data
    );
    return response;
  },
  (error) => {
    console.error(
      `❌ [Axios Response Error] [${(error.config?.method || "GET").toUpperCase()}] ${error.config?.url} (Status: ${error.response?.status}):`,
      {
        data: error.response?.data,
        message: error.message,
      }
    );
    return Promise.reject(error);
  }
);

// ==========================================
// RTK Query Base Query with Logging
// ==========================================
const rawBaseQuery = fetchBaseQuery({
  baseUrl: BASE_URL,

  prepareHeaders: async (headers) => {
    const token =
      (await AsyncStorage.getItem("token")) ||
      (await AsyncStorage.getItem("accessToken"));

    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
      headers.set("Cookie", `eduintern_token=${token}`);
    }

    return headers;
  },

  credentials: "include",
});

const baseQueryWithLogging: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  const url = typeof args === "string" ? args : args.url;
  const method = typeof args === "string" ? "GET" : args.method || "GET";
  const body = typeof args === "string" ? undefined : args.body;
  const params = typeof args === "string" ? undefined : args.params;

  console.log(`🌐 [RTK Query Request] [${method}] ${BASE_URL}${url.startsWith("/") ? "" : "/"}${url}`, {
    endpoint: api.endpoint,
    body,
    params,
  });

  const result = await rawBaseQuery(args, api, extraOptions);

  if (result.error) {
    console.error(`❌ [RTK Query Error] [${method}] ${url}:`, {
      endpoint: api.endpoint,
      status: result.error.status,
      errorData: result.error.data,
    });

    // 🚨 SESSION EXPIRED (matching web handleSessionExpired)
    if (result.error.status === 401 && !url.includes("login")) {
      console.warn("🚨 [BaseApi] Session expired (401). Clearing stored auth token.");
      await AsyncStorage.removeItem("token");
      await AsyncStorage.removeItem("accessToken");
    }
  } else {
    console.log(`✅ [RTK Query Response] [${method}] ${url}:`, {
      endpoint: api.endpoint,
      data: result.data,
    });
  }

  return result;
};

// ==========================================
// RTK Query Base API
// ==========================================
export const baseApi = createApi({
  reducerPath: "api",
  baseQuery: baseQueryWithLogging,
  tagTypes: [
    "Auth",
    "Faculty",
    "FacultyStats",
    "Video",
    "Doubt",
    "StudyMaterial",
  ],
  endpoints: () => ({}),
});

