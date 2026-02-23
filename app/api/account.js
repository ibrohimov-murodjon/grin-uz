import { axiosInstance as axios } from '../lib/axios';

export const getMyBalance = async () => {
  const response = await axios.get('/balance');

  return response;
};

export const getMyTransactions = async () => {
  const response = await axios.get('/balance/transactions');

  return response;
};
