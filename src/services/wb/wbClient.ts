import { TariffsBoxResponseSchema } from "./schemas/tariffsBox.schema.js";

const WB_URL = "https://common-api.wildberries.ru/api/v1/tariffs/box";

export async function fetchTariffsBox(token?: string) {
  const res = await fetch(WB_URL, {
    method: "GET",
    headers: {
      Authorization: token ? `Bearer ${token}` : "",
      "Content-Type": "application/json",
    },
  });

  if (res.status === 429) {
    throw new Error("WB rate limit exceeded");
  }

  if (res.status === 401) {
    throw new Error("WB unauthorized — проверь токен");
  }

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`WB error: ${res.status} ${text}`);
  }

  const json = await res.json();

  const parsed = TariffsBoxResponseSchema.parse(json);

  return parsed.report;
}