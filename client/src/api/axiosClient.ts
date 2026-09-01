import axios from "axios";
import apiURL from "./config";

// Shared axios instance — all API calls should use this
const axiosClient = axios.create({
  baseURL: apiURL,
  withCredentials: true, // Always send cookies
});

// Module-level callback — AuthContext sets this so the interceptor can update React state
type TokenCallback = (token: string | null, user: any) => void;
let onTokenRefreshed: TokenCallback | null = null;

export const setOnTokenRefreshed = (cb: TokenCallback | null) => {
  onTokenRefreshed = cb;
};

// Auto-refresh logic: when a request gets 401, try refreshing the token
axiosClient.interceptors.response.use(
  (res) => res,
  async (error) => {
    const original = error.config;

    // Only retry once, and don't retry the refresh endpoint itself
    if (
      error.response?.status === 401 &&
      !original._retry &&
      !original.url?.includes("/auth/refresh")
    ) {
      original._retry = true;

      try {
        const { data } = await axios.post(
          `${apiURL}/auth/refresh`,
          {},
          { withCredentials: true }
        );

        // Update the Authorization header with the new token
        original.headers.Authorization = `Bearer ${data.accessToken}`;

        // Notify AuthContext of the new token
        if (onTokenRefreshed) {
          onTokenRefreshed(data.accessToken, data.user);
        }

        return axiosClient(original);
      } catch (err) {
        // Refresh failed — user needs to log in again
        if (onTokenRefreshed) {
          onTokenRefreshed(null, null);
        }
        return Promise.reject(err);
      }
    }

    return Promise.reject(error);
  }
);

export default axiosClient;