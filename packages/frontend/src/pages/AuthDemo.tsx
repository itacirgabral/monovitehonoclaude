import { useAuth } from '../context/AuthContext';

function AuthDemo() {
  const { user, isAuthenticated, isLoading, login, logout } = useAuth();

  if (isLoading) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <h2>Loading...</h2>
        <p>Please wait while we check your authentication status.</p>
      </div>
    );
  }

  return (
    <div style={{ padding: '2rem', maxWidth: '600px', margin: '0 auto' }}>
      <h1>Zitadel OAuth Demo</h1>

      <div style={{
        marginTop: '2rem',
        padding: '2rem',
        border: '1px solid #ccc',
        borderRadius: '8px',
        backgroundColor: '#f9f9f9'
      }}>
        {isAuthenticated ? (
          <div>
            <h2 style={{ color: 'green' }}>Welcome!</h2>

            <div style={{ marginTop: '1rem', textAlign: 'left' }}>
              <h3>User Information:</h3>
              <ul style={{ lineHeight: '1.8' }}>
                <li><strong>Name:</strong> {user?.profile?.name || 'N/A'}</li>
                <li><strong>Email:</strong> {user?.profile?.email || 'N/A'}</li>
                <li>
                  <strong>Email Verified:</strong>{' '}
                  <span style={{
                    color: user?.profile?.email_verified ? 'green' : 'red',
                    fontWeight: 'bold'
                  }}>
                    {user?.profile?.email_verified !== undefined
                      ? (user?.profile?.email_verified ? '✓ Yes' : '✗ No')
                      : 'Unknown'}
                  </span>
                </li>
                <li><strong>Username:</strong> {user?.profile?.preferred_username || 'N/A'}</li>
                <li><strong>User ID:</strong> {user?.profile?.sub || 'N/A'}</li>
              </ul>
            </div>

            <div style={{ marginTop: '2rem' }}>
              <button
                onClick={() => logout()}
                style={{
                  padding: '12px 24px',
                  fontSize: '16px',
                  backgroundColor: '#dc3545',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontWeight: 'bold'
                }}
                onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#c82333'}
                onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#dc3545'}
              >
                Logout
              </button>
            </div>
          </div>
        ) : (
          <div>
            <h2>You are not logged in</h2>
            <p style={{ marginTop: '1rem', color: '#666' }}>
              Click the button below to authenticate with Zitadel using OAuth 2.0 with PKCE flow.
            </p>

            <div style={{ marginTop: '2rem' }}>
              <button
                onClick={() => login()}
                style={{
                  padding: '12px 24px',
                  fontSize: '16px',
                  backgroundColor: '#007bff',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontWeight: 'bold'
                }}
                onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#0056b3'}
                onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#007bff'}
              >
                Login / Sign Up
              </button>
            </div>
          </div>
        )}
      </div>

      <div style={{ marginTop: '2rem', padding: '1rem', backgroundColor: '#e9ecef', borderRadius: '4px' }}>
        <h3>How it works:</h3>
        <ol style={{ textAlign: 'left', lineHeight: '1.8' }}>
          <li>Click "Login / Sign Up" to redirect to Zitadel</li>
          <li>Authenticate with your Zitadel account</li>
          <li>Get redirected back with an OAuth code</li>
          <li>Token is validated by the backend</li>
          <li>User info is displayed here</li>
        </ol>
      </div>
    </div>
  );
}

export default AuthDemo;
