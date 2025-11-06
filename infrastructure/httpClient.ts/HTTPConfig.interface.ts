export interface IHTTPConfig<D = unknown> {
  params?: Record<string, unknown>;
  headers?: Record<string, string>;
  data?: D;
  onUploadProgress?: (progressEvent: {
    loaded: number;
    total?: number;
  }) => void;
}
