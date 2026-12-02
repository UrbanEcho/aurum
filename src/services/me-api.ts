/**
 * Signed-in account reads served by `GET /api/v1/me/bootstrap`.
 *
 * The boot sequence resolves the browser session, the public user and the
 * organization memberships in one round trip. The authorization half of that
 * document is primed here so the permissions provider does not repeat the read
 * on first paint; later refreshes request only the authorization blocks.
 */

import type { MateriaSchema } from "types/urbanecho/api/materia-schemas";
import { throwProblem } from "../utils/problem";
import { sessionClient, type AuthResponse } from "./session-client";
import { getApiBaseUrl } from "@/services/auth-core.ts";

const ME_BOOTSTRAP_PATH = "/api/v1/me/bootstrap";

export type MeBootstrap = MateriaSchema<"AuthBootstrap">;
export type MePublicUser = MateriaSchema<"AuthPublicUser">;
export type MeOrganizationMembership =
  MateriaSchema<"AuthOrganizationMembership">;

type BootstrapBlock = "session" | "me" | "organizationMemberships";

/** Authorization inputs of the signed-in user. */
export interface MeAuthorization {
  me: MePublicUser;
  organizationMemberships: MeOrganizationMembership[];
}

let primedAuthorization: MeAuthorization | null = null;

const bootstrapUrl = (baseUrl: string, include: BootstrapBlock[]): string =>
  `${baseUrl}${ME_BOOTSTRAP_PATH}?include=${include.join(",")}`;

const authorizationFrom = (body: MeBootstrap): MeAuthorization | null =>
  body.me && body.organizationMemberships
    ? {
        me: body.me,
        organizationMemberships: body.organizationMemberships.items,
      }
    : null;

const readBootstrap = (baseUrl: string): Promise<Response> =>
  fetch(bootstrapUrl(baseUrl, ["session", "me", "organizationMemberships"]), {
    headers: { Accept: "application/json" },
    credentials: "include",
  });

const isSignedOut = (response: Response): boolean =>
  response.status === 401 || response.status === 403;

/**
 * Resolve the browser session at boot. The access cookie lives minutes while
 * the refresh cookie lives days, so a 401/403 first renews the session and
 * reads again; only when that fails too is the boot signed out (null). Any
 * other failure raises the server problem.
 */
export async function bootstrapSession(
  baseUrl: string,
): Promise<AuthResponse | null> {
  sessionClient.configure(baseUrl);
  let response = await readBootstrap(baseUrl);
  if (isSignedOut(response)) {
    const renewed = await sessionClient.refresh(baseUrl).then(
      () => true,
      () => false,
    );
    if (renewed) response = await readBootstrap(baseUrl);
  }
  if (isSignedOut(response)) {
    primedAuthorization = null;
    sessionClient.clear();
    return null;
  }
  if (!response.ok) {
    await throwProblem(response, { fallback: "Session load failed" });
  }
  const body = (await response.json()) as MeBootstrap;
  primedAuthorization = authorizationFrom(body);
  return sessionClient.accept(body.session);
}

/**
 * Hand over the authorization read by the boot request, once, when it belongs
 * to `userId`. Returns null when nothing is primed for that user.
 */
export function takePrimedAuthorization(
  userId: string,
): MeAuthorization | null {
  const primed = primedAuthorization;
  primedAuthorization = null;
  return primed?.me.id === userId ? primed : null;
}

/** Read the signed-in user's authorization blocks. */
export async function fetchAuthorization(
  signal?: AbortSignal,
): Promise<MeAuthorization> {
  const response = await sessionClient.request(
    bootstrapUrl(getApiBaseUrl(), ["me", "organizationMemberships"]),
    { headers: { Accept: "application/json" }, signal },
  );
  if (!response.ok) {
    await throwProblem(response, { fallback: "Unable to load permissions" });
  }
  const authorization = authorizationFrom(
    (await response.json()) as MeBootstrap,
  );
  if (!authorization) throw new Error("Invalid bootstrap response");
  return authorization;
}
