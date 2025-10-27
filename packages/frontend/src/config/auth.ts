import { UserManager, UserManagerSettings } from 'oidc-client-ts';

/**
 * OIDC configuration for Zitadel OAuth
 * Using PKCE flow (no client secret needed)
 */
const oidcConfig: UserManagerSettings = {
  authority: import.meta.env.VITE_ZITADEL_ISSUER,
  client_id: import.meta.env.VITE_ZITADEL_CLIENT_ID,
  redirect_uri: import.meta.env.VITE_ZITADEL_REDIRECT_URI,
  post_logout_redirect_uri: import.meta.env.VITE_ZITADEL_POST_LOGOUT_REDIRECT_URI,
  response_type: 'code',
  scope: 'openid profile email',
  loadUserInfo: true,
  automaticSilentRenew: false,
};

/**
 * UserManager instance for handling OIDC operations
 * - Sign in redirect
 * - Sign out redirect
 * - Callback handling
 * - User state management
 */
export const userManager = new UserManager(oidcConfig);

// Log OIDC events for debugging
userManager.events.addUserLoaded((user) => {
  console.log('User loaded:', user.profile);
});

userManager.events.addUserUnloaded(() => {
  console.log('User unloaded');
});

userManager.events.addAccessTokenExpiring(() => {
  console.log('Access token expiring...');
});

userManager.events.addAccessTokenExpired(() => {
  console.log('Access token expired');
});

userManager.events.addSilentRenewError((error) => {
  console.error('Silent renew error:', error);
});
