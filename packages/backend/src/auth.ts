import * as jose from 'jose';

/**
 * Zitadel token validation configuration
 */
const ZITADEL_ISSUER = process.env.ZITADEL_ISSUER || '';
const ZITADEL_CLIENT_ID = process.env.ZITADEL_CLIENT_ID || '';

interface ZitadelTokenPayload {
  sub: string;
  email?: string;
  email_verified?: boolean;
  name?: string;
  given_name?: string;
  family_name?: string;
  preferred_username?: string;
  iss: string;
  aud: string | string[];
  exp: number;
  iat: number;
  [key: string]: unknown;
}

interface ValidationResult {
  valid: boolean;
  payload?: ZitadelTokenPayload;
  error?: string;
}

/**
 * Fetches the JWKS (JSON Web Key Set) URI from Zitadel's OpenID configuration
 */
async function getJwksUri(): Promise<string> {
  const wellKnownUrl = `${ZITADEL_ISSUER}/.well-known/openid-configuration`;

  const response = await fetch(wellKnownUrl);
  if (!response.ok) {
    throw new Error(`Failed to fetch OpenID configuration: ${response.statusText}`);
  }

  const config = await response.json() as { jwks_uri?: string };

  if (!config.jwks_uri) {
    throw new Error('jwks_uri not found in OpenID configuration');
  }

  return config.jwks_uri;
}

/**
 * Validates a Zitadel JWT token using JOSE
 *
 * @param token - The JWT access token from Zitadel
 * @returns ValidationResult with payload if valid, or error if invalid
 */
export async function validateZitadelToken(token: string): Promise<ValidationResult> {
  try {
    // Validate environment variables
    if (!ZITADEL_ISSUER) {
      return {
        valid: false,
        error: 'ZITADEL_ISSUER environment variable is not set'
      };
    }

    if (!ZITADEL_CLIENT_ID) {
      return {
        valid: false,
        error: 'ZITADEL_CLIENT_ID environment variable is not set'
      };
    }

    // Get JWKS URI from OpenID configuration
    const jwksUri = await getJwksUri();

    // Create a JWKS remote (jose will fetch and cache the keys)
    const JWKS = jose.createRemoteJWKSet(new URL(jwksUri));

    // Verify the JWT token
    const { payload } = await jose.jwtVerify(token, JWKS, {
      issuer: ZITADEL_ISSUER,
      audience: ZITADEL_CLIENT_ID,
    });

    return {
      valid: true,
      payload: payload as ZitadelTokenPayload
    };

  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    return {
      valid: false,
      error: `Token validation failed: ${errorMessage}`
    };
  }
}

/**
 * Format user info for console logging
 */
export function formatUserInfo(payload: ZitadelTokenPayload): string {
  const emailVerifiedStatus = payload.email_verified !== undefined
    ? (payload.email_verified ? '✓ Verified' : '✗ Not Verified')
    : 'Unknown';

  const info = [
    '╔══════════════════════════════════════════════════════════╗',
    '║                    USER AUTHENTICATED                    ║',
    '╠══════════════════════════════════════════════════════════╣',
    `║ User ID:   ${payload.sub.padEnd(43)}║`,
    payload.email ? `║ Email:     ${payload.email.padEnd(43)}║` : null,
    payload.email ? `║ Verified:  ${emailVerifiedStatus.padEnd(43)}║` : null,
    payload.name ? `║ Name:      ${payload.name.padEnd(43)}║` : null,
    payload.given_name ? `║ Given:     ${payload.given_name.padEnd(43)}║` : null,
    payload.family_name ? `║ Family:    ${payload.family_name.padEnd(43)}║` : null,
    payload.preferred_username ? `║ Username:  ${payload.preferred_username.padEnd(43)}║` : null,
    '╠══════════════════════════════════════════════════════════╣',
    `║ Issued At: ${new Date(payload.iat * 1000).toISOString().padEnd(43)}║`,
    `║ Expires:   ${new Date(payload.exp * 1000).toISOString().padEnd(43)}║`,
    '╚══════════════════════════════════════════════════════════╝',
  ];

  return info.filter(Boolean).join('\n');
}
