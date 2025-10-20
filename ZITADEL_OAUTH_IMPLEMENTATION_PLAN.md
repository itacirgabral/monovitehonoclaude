# Zitadel OAuth Implementation Plan

## Overview
Implement a simple fullstack authentication demo with Zitadel OAuth using PKCE flow.

## Goal
- Frontend: One page with a button (Login/Signup or Logout)
- After login: Frontend sends token to backend
- Backend: Validates token and logs user info to console

---

## Step 1: Backend - Create Token Validation Endpoint

### File: `packages/backend/src/auth.ts`

Create a new file with:

1. Import required packages:
   - `jose` for JWT validation
   - Environment variables for Zitadel configuration

2. Create function `validateZitadelToken(token: string)`:
   - Fetch Zitadel JWKS (JSON Web Key Set) from: `${ZITADEL_ISSUER}/.well-known/openid-configuration`
   - Get the jwks_uri from the response
   - Fetch the public keys from jwks_uri
   - Use `jose` to verify the JWT token signature
   - Validate token claims (issuer, audience, expiration)
   - Return decoded user info

3. Export the validation function

### File: `packages/backend/src/index.ts`

Add new endpoint:

```typescript
POST /api/auth/validate
```

Implementation:
1. Get token from request body: `{ token: string }`
2. Call `validateZitadelToken(token)`
3. If valid:
   - Extract user info (sub, email, name, etc.)
   - Console.log the user info with a nice format
   - Return success response with user data
4. If invalid:
   - Return 401 error

---

## Step 2: Frontend - Setup OIDC Client Configuration

### File: `packages/frontend/src/config/auth.ts`

Create auth configuration:

1. Import `UserManager` from `oidc-client-ts`
2. Create OIDC config object:
   ```typescript
   {
     authority: import.meta.env.VITE_ZITADEL_ISSUER,
     client_id: import.meta.env.VITE_ZITADEL_CLIENT_ID,
     redirect_uri: import.meta.env.VITE_ZITADEL_REDIRECT_URI,
     post_logout_redirect_uri: import.meta.env.VITE_ZITADEL_POST_LOGOUT_REDIRECT_URI,
     response_type: 'code',
     scope: 'openid profile email',
     loadUserInfo: true,
   }
   ```
3. Export `UserManager` instance with this config

---

## Step 3: Frontend - Create Auth Context

### File: `packages/frontend/src/context/AuthContext.tsx`

Create React context for authentication:

1. Define AuthContext state:
   - `user`: User object or null
   - `isAuthenticated`: boolean
   - `isLoading`: boolean

2. Create `AuthProvider` component:
   - Use `UserManager` from config
   - On mount: Check if user is already logged in (`userManager.getUser()`)
   - Set user state if found

3. Create auth functions:
   - `login()`: Call `userManager.signinRedirect()`
   - `logout()`: Call `userManager.signoutRedirect()`
   - `sendTokenToBackend(token)`: POST request to `/api/auth/validate`

4. Export AuthContext and useAuth hook

---

## Step 4: Frontend - Create Callback Handler

### File: `packages/frontend/src/pages/AuthCallback.tsx`

Handle OAuth redirect callback:

1. Import `UserManager` from config
2. On component mount:
   - Call `userManager.signinRedirectCallback()`
   - Get the user object with access token
   - Send token to backend: `POST /api/auth/validate` with `{ token: user.access_token }`
   - Navigate to home page
3. Show loading message while processing

---

## Step 5: Frontend - Create Auth Demo Page

### File: `packages/frontend/src/pages/AuthDemo.tsx`

Create the demo page:

1. Import `useAuth` hook
2. Get auth state: `const { user, isAuthenticated, isLoading, login, logout } = useAuth()`
3. Render UI:
   ```
   If isLoading:
     Show "Loading..."

   If isAuthenticated:
     Show: "Welcome, {user.profile.name}"
     Show: Button "Logout" -> onClick calls logout()

   If NOT isAuthenticated:
     Show: "You are not logged in"
     Show: Button "Login / Sign Up" -> onClick calls login()
   ```

---

## Step 6: Frontend - Add Routes

### File: `packages/frontend/src/App.tsx`

Add routing:

1. Import React Router components
2. Add AuthProvider wrapper around routes
3. Add routes:
   - `/` - Home (existing)
   - `/auth-demo` - AuthDemo page
   - `/auth/callback` - AuthCallback handler

---

## Step 7: Backend - Load Environment Variables

### File: `packages/backend/src/index.ts`

At the top of the file:

1. Import `dotenv/config` to load .env file
2. Ensure environment variables are available:
   - `ZITADEL_ISSUER`
   - `ZITADEL_CLIENT_ID`

---

## Step 8: Testing Checklist

Test the implementation:

1. ✅ Start backend: `npm run dev:backend`
2. ✅ Start frontend: `npm run dev:frontend`
3. ✅ Visit `http://localhost:5173/auth-demo`
4. ✅ Click "Login / Sign Up" button
5. ✅ Redirected to Zitadel login page
6. ✅ Login with Zitadel account
7. ✅ Redirected back to `/auth/callback`
8. ✅ Token sent to backend
9. ✅ Backend console shows user info
10. ✅ Redirected to home or auth-demo page
11. ✅ Button now shows "Logout"
12. ✅ Click "Logout" - redirected to Zitadel
13. ✅ Redirected back, button shows "Login / Sign Up"

---

## File Structure Summary

```
packages/
├── backend/
│   ├── src/
│   │   ├── auth.ts          (NEW - Token validation logic)
│   │   └── index.ts         (MODIFY - Add dotenv, add /api/auth/validate endpoint)
│   └── .env                 (EXISTS - Already configured)
│
└── frontend/
    ├── src/
    │   ├── config/
    │   │   └── auth.ts      (NEW - OIDC configuration)
    │   ├── context/
    │   │   └── AuthContext.tsx  (NEW - Auth state management)
    │   ├── pages/
    │   │   ├── AuthDemo.tsx     (NEW - Demo page with login/logout button)
    │   │   └── AuthCallback.tsx (NEW - OAuth callback handler)
    │   └── App.tsx          (MODIFY - Add routes)
    └── .env                 (EXISTS - Already configured)
```

---

## Implementation Order

1. Backend validation endpoint (Step 1, Step 7)
2. Frontend OIDC config (Step 2)
3. Frontend Auth Context (Step 3)
4. Frontend Callback handler (Step 4)
5. Frontend Demo Page (Step 5)
6. Frontend Routes (Step 6)
7. Test everything (Step 8)

---

## Key Notes

- Use PKCE flow (no client secret needed)
- Frontend stores user in memory (no localStorage for tokens)
- Backend validates token but doesn't create session/cookie
- Backend only logs user info to console for demo purposes
- All environment variables already configured in .env files
