import { createRemoteJWKSet, jwtVerify } from "jose";

const PROJECT_ID = "dogwood-anvil-z1ttq";

const GOOGLE_PUBLIC_KEYS = createRemoteJWKSet(
  new URL("https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com")
);

export async function verifyAdminRequest(authorization?: string) {
  if (!authorization?.startsWith("Bearer ")) {
    return null;
  }

  const adminEmail = process.env.ADMIN_EMAIL_PUBLIC?.trim().toLowerCase();

  if (!adminEmail) {
    throw new Error("ADMIN_EMAIL_PUBLIC environment variable is missing");
  }

  try {
    const token = authorization.slice(7);

    const { payload } = await jwtVerify(token, GOOGLE_PUBLIC_KEYS, {
      issuer: `https://securetoken.google.com/${PROJECT_ID}`,
      audience: PROJECT_ID
    });

    if (
      typeof payload.email !== "string" ||
      payload.email.toLowerCase() !== adminEmail ||
      payload.email_verified !== true
    ) {
      return null;
    }

    return payload;
  } catch {
    return null;
  }
}
