import API_BASE_URL from "./api";
import axios from "axios";

const API = `${API_BASE_URL}/api/categories`;

const config = (token) => ({
  headers: {
    Authorization: `Bearer ${token}`,
  },
});

export const getCategories = async (token) => {
  const response = await axios.get(API, config(token));
  return response.data;
};

export const addCategory = async (name, token) => {
  const response = await axios.post(API, { name }, config(token));
  return response.data;
};

export const updateCategory = async (id, name, token) => {
  const response = await axios.put(
    `${API}/${id}`,
    { name },
    config(token)
  );
  return response.data;
};

export const deleteCategory = async (id, token) => {
  const response = await axios.delete(
    `${API}/${id}`,
    config(token)
  );
  return response.data;
};
