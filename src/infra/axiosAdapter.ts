import IHttpClient from "./IHttpClient";
import axios from "axios";

export default class AxiosAdapter implements IHttpClient {
    constructor() {
        // const baseURL = import.meta.env.EXPO_PUBLIC_API_URL;

        // axios.defaults.baseURL = baseURL;
        // const token = localStorage.getItem("token");
        // if (token) {
        //     axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
        // }

        // // Interceptor global para erros
        // axios.interceptors.response.use(
        //     (response) => response,
        //     (error) => {
        //         if (error.response && (error.response.status === 401 || error.response.status === 403)) {
        //             localStorage.removeItem("token");
        //             window.location.href = "/login";
        //         }
        //         return Promise.reject(error);
        //     }
        // );
    }

    async get(url: string, config?: any): Promise<any> {
        const res = await axios.get(url, config);
        return res.data;
    }

    async post(url: string, data: any): Promise<any> {
        const res = await axios.post(url, data);
        return res.data;
    }

    async put(url: string, data: any, config?: any): Promise<any> {
        const res = await axios.put(url, data, config);
        return res.data;
    }

    async delete(url: string) {
        const res = await axios.delete(url);
        return res.data;
    }

    setHeaders(headers: any) {
        axios.defaults.headers = headers;
    }
}