export interface OpenWAConfig {
  baseUrl: string;
  sessionId: string;
  headers: Record<string, string>;
}

export function getOpenWAConfig(): OpenWAConfig {
  const openwaBaseUrl = process.env.OPENWA_BASE_URL || "http://localhost:2785";
  const sessionId = process.env.OPENWA_SESSION_ID || "totalchainecommerce-session";
  const apiKey = process.env.OPENWA_API_KEY || "";
  const baseUrl = openwaBaseUrl.endsWith("/api") ? openwaBaseUrl : `${openwaBaseUrl}/api`;
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    "X-API-Key": apiKey,
  };
  return { baseUrl, sessionId, headers };
}

let cachedEffectiveId = "";

export async function resolveEffectiveSessionId(
  baseUrl: string,
  sessionId: string,
  headers: Record<string, string>,
): Promise<string> {
  if (cachedEffectiveId) return cachedEffectiveId;

  const createResp = await fetch(`${baseUrl}/sessions`, {
    method: "POST",
    headers,
    body: JSON.stringify({ name: sessionId }),
  });

  let sessionData: any;
  if (createResp.ok) {
    sessionData = await createResp.json();
  } else if (createResp.status === 409) {
    const body = await createResp.text();
    try { sessionData = JSON.parse(body); } catch { sessionData = null; }
  }

  let effectiveId = sessionData?.id || null;
  if (!effectiveId) {
    const listResp = await fetch(`${baseUrl}/sessions`, { headers });
    if (listResp.ok) {
      const sessions: any[] = await listResp.json();
      const found = sessions.find((s: any) => s.name === sessionId);
      effectiveId = found?.id || null;
    }
  }

  cachedEffectiveId = effectiveId || sessionId;
  return cachedEffectiveId;
}

export async function ensureSessionActive(
  baseUrl: string,
  effectiveId: string,
  headers: Record<string, string>,
): Promise<boolean> {
  const startResp = await fetch(`${baseUrl}/sessions/${encodeURIComponent(effectiveId)}/start`, {
    method: "POST",
    headers,
  });
  return startResp.ok || startResp.status === 400;
}
