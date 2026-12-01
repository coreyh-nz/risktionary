// server-side only which is read once when the next.js server starts.
// client code gets the public subset through ConfigProvider / useConfig
// (src/providers/config-provider.tsx).
export interface PublicConfig {
  apiUrl: string
  wsUrl: string
  surveyUrl: string
}

export const config: PublicConfig = {
  apiUrl: process.env.API_URL ?? "http://localhost:8080",
  wsUrl: process.env.WS_URL ?? "ws://localhost:8080/ws",
  surveyUrl: process.env.SURVEY_URL ?? "",
}

// what gets sent to the client
export const publicConfig: PublicConfig = {
  apiUrl: config.apiUrl,
  wsUrl: config.wsUrl,
  surveyUrl: config.surveyUrl,
}
