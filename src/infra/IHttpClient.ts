export default interface IHttpClient {
    get(url: string, config?: any): Promise<any>;
    post(url: string, data: any, config?: any): Promise<any>;
    put(url: string, data: any, config?: any): Promise<any>;
    delete(url: string, config?: any): Promise<any>;
    setHeaders(headers: Record<string, string>): void;
}