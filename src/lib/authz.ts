/**
 * Ownership check used by protected routes. Keep it a pure function so the
 * anti-IDOR invariant is unit-testable without booting auth or the database.
 */
export type OwnershipCheck =
  { ok: true; userId: string } | { ok: false; status: 401 | 403; reason: string };

export function checkOwnership(
  sessionUserId: string | null | undefined,
  resourceOwnerId: string
): OwnershipCheck {
  if (!sessionUserId) {
    return { ok: false, status: 401, reason: "Authentication required." };
  }
  if (sessionUserId !== resourceOwnerId) {
    return { ok: false, status: 403, reason: "You do not have access to this resource." };
  }
  return { ok: true, userId: sessionUserId };
}
