export class SeConectaApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly body?: unknown,
  ) {
    super(message);
    this.name = "SeConectaApiError";
  }
}

export type AccessTokenProvider = () => string | null | Promise<string | null>;

export type SeConectaApiClientOptions = {
  baseUrl?: string;
  getAccessToken?: AccessTokenProvider;
  fetchImplementation?: typeof fetch;
};

function normalizeBaseUrl(value: string) {
  return value.replace(/\/+$/, "");
}

export class SeConectaApiClient {
  private readonly baseUrl: string;
  private readonly getAccessToken?: AccessTokenProvider;
  private readonly fetchImplementation: typeof fetch;

  constructor(options: SeConectaApiClientOptions = {}) {
    const configuredBaseUrl =
      options.baseUrl ??
      process.env.NEXT_PUBLIC_SECONNECTA_API_URL ??
      "http://localhost:8000/api/v1";
    this.baseUrl = normalizeBaseUrl(configuredBaseUrl);
    this.getAccessToken = options.getAccessToken;
    this.fetchImplementation = options.fetchImplementation ?? fetch;
  }

  async request<T>(path: string, init: RequestInit = {}): Promise<T> {
    const accessToken = await this.getAccessToken?.();
    const headers = new Headers(init.headers);
    headers.set("Accept", "application/json");
    if (init.body != null && !headers.has("Content-Type")) {
      headers.set("Content-Type", "application/json");
    }
    if (accessToken) {
      headers.set("Authorization", `Bearer ${accessToken}`);
    }

    const response = await this.fetchImplementation(`${this.baseUrl}${path}`, {
      ...init,
      headers,
    });
    const body = await response
      .json()
      .catch(() => null) as unknown;
    if (!response.ok) {
      const detail =
        body && typeof body === "object" && "detail" in body
          ? String(body.detail)
          : `Request failed with status ${response.status}`;
      throw new SeConectaApiError(detail, response.status, body);
    }
    return body as T;
  }
}

