import axios from "axios";
import { handleApiError } from "../error-handling/errorHandler";

const api = axios.create({
  baseURL: "http://localhost:3000/api/",
  headers: {
    Accept: "application/json",
  },
});

export const getRequest = async (url: string) => {
  try {
    const response = await api.get(url);
    return response.data;
  } catch (error) {
    handleApiError("getRequest", error);
  }
};

export const postRequest = async (
  endpoint: string,
  data: any,
  isFormData = false
) => {
  try {
    const headers = isFormData
      ? { "Content-Type": "multipart/form-data" }
      : { "Content-Type": "application/json" };

    const response = await api.post(endpoint, data, { headers });
    return response.data;
  } catch (error) {
    handleApiError("postRequest", error);
  }
};

export const putRequest = async (
  endpoint: string,
  data: any,
  isFormData = false
) => {
  try {
    const headers = isFormData
      ? { "Content-Type": "multipart/form-data" }
      : { "Content-Type": "application/json" };

    const response = await api.put(endpoint, data, { headers });
    return response.data;
  } catch (error) {
    handleApiError("putRequest", error);
  }
};
