import axios from 'axios';
import { IHTTPClient } from './httpClient.interface';
import { IHTTPConfig } from './HTTPConfig.interface';
import { IHTTPResponse } from './HTTPResponse.interface';

/**
 * A class that implements the `IHTTPClient` interface using Axios as the HTTP client.
 * Provides methods for making HTTP requests such as GET, POST, PUT, DELETE, and PATCH.
 */
export class AxiosHTTPClient implements IHTTPClient {
  private baseURL: string;
  private getToken: () => string;
  private tokenPrefix: string;

  constructor() {
    this.baseURL = process.env.API_BASE_URL || '';
    this.getToken = () => process.env.API_TOKEN || '';
    this.tokenPrefix = 'Bearer';
  }

  /**
   * Sends a GET request to the specified URL.
   *
   * @typeParam T - The expected response type.
   * @typeParam D - The request data type.
   * @param url - The endpoint URL.
   * @param config - Optional configuration for the HTTP request.
   * @returns A promise that resolves to the HTTP response.
   */
  async get<T = unknown, D = unknown>(
    url: string,
    config?: IHTTPConfig<D>
  ): Promise<IHTTPResponse<T>> {
    console.log("API Base URL:", this.baseURL);
    console.log("GET Request URL:", `${this.baseURL}${url}`);
    return axios.get<T, IHTTPResponse<T>, D>(url, {
      baseURL: this.baseURL,
      headers: {
        authorization: `${this.tokenPrefix} ${this.getToken()}`
      },
      ...config
    });
  }

  /**
   * Sends a POST request to the specified URL with an optional payload.
   *
   * @typeParam T - The expected response type.
   * @typeParam D - The request data type.
   * @param url - The endpoint URL.
   * @param payload - The data to be sent in the request body.
   * @param config - Optional configuration for the HTTP request.
   * @returns A promise that resolves to the HTTP response.
   */
  async post<T = unknown, D = unknown>(
    url: string,
    payload?: D,
    config?: IHTTPConfig<D>
  ): Promise<IHTTPResponse<T>> {
    return axios.post<T, IHTTPResponse<T>, D>(url, payload, {
      ...config,
      baseURL: this.baseURL,
      headers: {
        ...config?.headers,
        authorization: `${this.tokenPrefix} ${this.getToken()}`
      },
      onUploadProgress: config?.onUploadProgress
    });
  }

  /**
   * Sends a PUT request to the specified URL with an optional payload.
   *
   * @typeParam T - The expected response type.
   * @typeParam D - The request data type.
   * @param url - The endpoint URL.
   * @param payload - The data to be sent in the request body.
   * @param config - Optional configuration for the HTTP request.
   * @returns A promise that resolves to the HTTP response.
   */
  async put<T = unknown, D = unknown>(
    url: string,
    payload?: D,
    config?: IHTTPConfig<D>
  ): Promise<IHTTPResponse<T>> {
    return axios.put<T, IHTTPResponse<T>, D>(url, payload, {
      baseURL: this.baseURL,
      headers: {
        authorization: `${this.tokenPrefix} ${this.getToken()}`
      },
      ...config
    });
  }

  /**
   * Sends a DELETE request to the specified URL.
   *
   * @typeParam T - The expected response type.
   * @typeParam D - The request data type.
   * @param url - The endpoint URL.
   * @param config - Optional configuration for the HTTP request.
   * @returns A promise that resolves to the HTTP response.
   */
  async delete<T = unknown, D = unknown>(
    url: string,
    config?: IHTTPConfig<D>
  ): Promise<IHTTPResponse<T>> {
    return axios.delete<T, IHTTPResponse<T>, D>(url, {
      baseURL: this.baseURL,
      headers: {
        authorization: `${this.tokenPrefix} ${this.getToken()}`
      },
      ...config
    });
  }

  /**
   * Sends a PATCH request to the specified URL with an optional payload.
   *
   * @typeParam T - The expected response type.
   * @typeParam D - The request data type.
   * @param url - The endpoint URL.
   * @param payload - The data to be sent in the request body.
   * @param config - Optional configuration for the HTTP request.
   * @returns A promise that resolves to the HTTP response.
   */
  async patch<T = unknown, P = unknown>(
    url: string,
    payload: P,
    config?: IHTTPConfig<P>
  ): Promise<IHTTPResponse<T>> {
    return axios.patch<T, IHTTPResponse<T>, P>(url, payload, {
      baseURL: this.baseURL,
      headers: {
        authorization: `${this.tokenPrefix} ${this.getToken()}`
      },
      ...config
    });
  }
}
