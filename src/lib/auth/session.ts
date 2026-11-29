import { auth } from "@/lib/auth/auth";

export async function getAuthenticatedSession(headers: Headers) {
  return auth.api.getSession({ headers });
}
