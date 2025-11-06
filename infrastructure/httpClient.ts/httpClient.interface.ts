import { IHTTPConfig } from "./HTTPConfig.interface";
import { IHTTPResponse } from "./HTTPResponse.interface";

/**
 * Interface representing an HTTP client with methods for making HTTP requests.
 */
export interface IHTTPClient {
  /**
   * Sends a GET request to the specified URL.
   *
   * @template R - The type of the response data.
   * @template P - The type of the request parameters.
   * @param url - The URL to send the GET request to.
   * @param config - Optional configuration for the request, including parameters.
   * @returns A promise that resolves to the HTTP response.
   */
  get: <R = unknown, P = unknown>(
    url: string,
    config?: IHTTPConfig<P>
  ) => Promise<IHTTPResponse<R>>;

  /**
   * Sends a POST request to the specified URL with an optional payload.
   *
   * @template R - The type of the response data.
   * @template P - The type of the request payload.
   * @param url - The URL to send the POST request to.
   * @param payload - Optional payload to include in the request body.
   * @param config - Optional configuration for the request.
   * @returns A promise that resolves to the HTTP response.
   */
  post: <R = unknown, P = unknown>(
    url: string,
    payload?: P,
    config?: IHTTPConfig<P>
  ) => Promise<IHTTPResponse<R>>;

  /**
   * Sends a PUT request to the specified URL with an optional payload.
   *
   * @template R - The type of the response data.
   * @template P - The type of the request payload.
   * @param url - The URL to send the PUT request to.
   * @param payload - Optional payload to include in the request body.
   * @param config - Optional configuration for the request.
   * @returns A promise that resolves to the HTTP response.
   */
  put: <R = unknown, P = unknown>(
    url: string,
    payload?: P,
    config?: IHTTPConfig<P>
  ) => Promise<IHTTPResponse<R>>;

  /**
   * Sends a DELETE request to the specified URL.
   *
   * @template R - The type of the response data.
   * @template P - The type of the request parameters.
   * @param url - The URL to send the DELETE request to.
   * @param config - Optional configuration for the request, including parameters.
   * @returns A promise that resolves to the HTTP response.
   */
  delete: <R = unknown, P = unknown>(
    url: string,
    config?: IHTTPConfig<P>
  ) => Promise<IHTTPResponse<R>>;

  /**
   * Sends a PATCH request to the specified URL with an optional payload.
   *
   * @template R - The type of the response data.
   * @template P - The type of the request payload.
   * @param url - The URL to send the PATCH request to.
   * @param payload - Optional payload to include in the request body.
   * @param config - Optional configuration for the request.
   * @returns A promise that resolves to the HTTP response.
   */
  patch: <R = unknown, P = unknown>(
    url: string,
    payload?: P,
    config?: IHTTPConfig<P>
  ) => Promise<IHTTPResponse<R>>;
}
