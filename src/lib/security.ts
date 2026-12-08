export type SameOriginCheckResult = { ok: true } | { ok: false; status: 403; reason: string };

/**
 * Guards state-changing Route Handlers (POST/PUT/PATCH/DELETE) against cross-site
 * requests without comparing Origin against Host/URL (which breaks behind reverse proxies).
 *
 * Rules:
 * - If Sec-Fetch-Site is present, only "same-origin" or "none" is permitted.
 * - If Sec-Fetch-Site is absent on a cookie-authenticated request, require a non-null Origin.
 */
export function validateSameOriginWrite(request: Request): SameOriginCheckResult {
  const fetchSite = request.headers.get("sec-fetch-site")?.trim().toLowerCase();

  if (fetchSite) {
    if (fetchSite === "same-origin" || fetchSite === "none") {
      return { ok: true };
    }

    return {
      ok: false,
      status: 403,
      reason: "Cross-site state-changing request rejected.",
    };
  }

  const hasCookie = Boolean(request.headers.get("cookie")?.trim());
  const origin = request.headers.get("origin")?.trim().toLowerCase();

  if (hasCookie && (!origin || origin === "null")) {
    return {
      ok: false,
      status: 403,
      reason: "Missing or null Origin on cookie-bearing write request.",
    };
  }

  if (origin === "null") {
    return {
      ok: false,
      status: 403,
      reason: "Null Origin is not permitted for write requests.",
    };
  }

  return { ok: true };
}

/**
 * Validates that a user-supplied URL uses only http(s) or relative paths,
 * rejecting javascript:, data:, vbscript:, and protocol-relative open redirects.
 */
export function isSafeNavigationUrl(rawUrl: string): boolean {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return false;
  }

  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) {
    return true;
  }

  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}
