import axios, {
	type AxiosRequestConfig,
	type AxiosResponse,
	type InternalAxiosRequestConfig,
	isAxiosError,
} from "axios";
import { ENV } from "../env";
import { LfisApi } from "./generated/lfis-api";

export const lfisClient = new LfisApi({
	baseURL: ENV.LFIS_API_URL,
});

let cachedToken: string | null = null;
let tokenExpirySec = 0; // epoch seconds

async function getAccessToken(): Promise<string> {
	const now = Math.floor(Date.now() / 1000);

	if (cachedToken && now < tokenExpirySec - 60) {
		return cachedToken;
	}

	const res = await axios.post<{ access_token: string; expires_in: number }>(
		ENV.LFIS_TOKEN_URL,
		{
			grant_type: "client_credentials",
			client_id: ENV.LFIS_CLIENT_ID,
			client_secret: ENV.LFIS_CLIENT_SECRET,
			audience: ENV.LFIS_AUDIENCE,
		},
	);

	const { access_token, expires_in } = res.data;

	cachedToken = access_token;
	tokenExpirySec = now + expires_in;
	return access_token;
}

async function refreshToken(cfg: AxiosRequestConfig) {
	cachedToken = null;
	const token = await getAccessToken();
	if (!cfg.headers) {
		cfg.headers = {};
	}
	cfg.headers.Authorization = `Bearer ${token}`;
}

lfisClient.instance.interceptors.request.use(
	async (cfg: InternalAxiosRequestConfig) => {
		const token = await getAccessToken();
		cfg.headers.Authorization = `Bearer ${token}`;
		return cfg;
	},
);

lfisClient.instance.interceptors.response.use(
	(response: AxiosResponse) => response,
	async (error: unknown) => {
		if (!isAxiosError(error)) {
			console.error(error);
			throw new Response("LFIS error", {
				status: 500,
				statusText: "Unknown error",
			});
		}

		const cfg = error.config as AxiosRequestConfig & { _retry?: boolean };

		if (error.response?.status === 401 && !cfg._retry) {
			cfg._retry = true;
			await refreshToken(cfg);
			return lfisClient.instance(cfg);
		}

		console.log(error.response?.data, " \nat ", error.response?.config.url);

		throw new Response(`LFIS error: ${error.response?.data.detail}`, {
			status: error.response?.data.status,
			statusText: error.response?.data.title,
		});
	},
);
