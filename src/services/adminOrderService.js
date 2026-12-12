import API_BASE_URL from "./api";
import axios from "axios";

const API_URL = `${API_BASE_URL}/api/orders`;
export const getAllOrders = async (token) => {
  const response = await axios.get(API_URL, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};
