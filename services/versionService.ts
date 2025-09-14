import api, { API_VERSION } from "../lib/axios";

export const getLastVersionApp= async () => {

  const response = await api.get(`${API_VERSION}/appsetting` );
  return response;
};