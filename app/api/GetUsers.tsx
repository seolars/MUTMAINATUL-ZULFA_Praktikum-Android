import { AxiosRequestConfig, AxiosResponse, RawAxiosRequestHeaders } from "axios";
import ApiManager from "./ApiManager";

export const GetUsers = (async () => {
  const config: AxiosRequestConfig = {
    method: 'GET',
    headers: {
      'content-type': 'application/json',
    } as RawAxiosRequestHeaders,
  };

  try {
    // Ubah '/users?page=1' menjadi '/list'
    const response: AxiosResponse = await ApiManager.get('/list', config);
    return response;
  } catch (err) {
    console.log("Error mengambil data:", err);
  }
})();