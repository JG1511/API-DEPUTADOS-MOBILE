import AxiosAdapter from "../axiosAdapter";
import IHttpClient from "../IHttpClient";

export default class DeputadosService {

    private readonly httpClient: IHttpClient;
    private readonly baseUrl: string;

    constructor() {
        this.httpClient = new AxiosAdapter();
        this.baseUrl = process.env.EXPO_PUBLIC_API_URL ?? '';
    }


    async getDeputados() {
        try {
            const response = await this.httpClient.get(`${this.baseUrl}deputados`, {
                headers: {
                    Accept: 'application/json',
                },
            });

            if (Array.isArray(response)) {
                return response;
            }

            if (Array.isArray(response?.dados)) {
                return response.dados;
            }

            return [];
        } catch (error) {
            console.error("Erro ao buscar deputados:", error);
            throw error;
        }
    }

    async getDeputadoById(id: number) {
        try {
            const response = await this.httpClient.get(`${this.baseUrl}deputados/${id}`, {
                headers: {
                    Accept: 'application/json',
                }
            });
            return response;
        } catch (error) {
            console.error("Erro ao buscar deputado:", error);
            throw error;
        }
    }
}