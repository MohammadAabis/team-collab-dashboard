import axiosClient from "./axiosClient";
import type { RegisterFormData } from "../types/auth";

export const RegisterUser = async (data: RegisterFormData) => {
  const resp = await axiosClient.post("/auth/register", data);
  return resp.data;
};

export const LoginUser = async (email: string, password: string) => {
  const resp = await axiosClient.post("/auth/login", { email, password });
  return resp.data;
};

export const logoutUser = async () => {
  const resp = await axiosClient.post("/auth/logout");
  return resp.data;
};

export const refreshToken = async () => {
  const resp = await axiosClient.post("/auth/refresh");
  return resp.data;
};

