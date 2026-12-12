import API_BASE_URL from "./api";
import axios from "axios";

const API_URL = `${API_BASE_URL}/api/payment`;
const ORDERS_API_URL = `${API_BASE_URL}/api/orders`;

export const createPaymentOrder = async (orderData) => {
  const response = await axios.post(
    `${API_URL}/create-order`,
    orderData
  );

  return response.data;
};

export const verifyPayment = async (paymentData) => {
  const response = await axios.post(
    `${API_URL}/verify`,
    paymentData
  );

  return response.data;
};

export const getMyOrders = async (token) => {
  const response = await axios.get(`${ORDERS_API_URL}/my`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};
