import { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { userManager } from '../config/auth';
import { useAuth } from '../context/AuthContext';

function AuthCallback() {
  const navigate = useNavigate();
  const { sendTokenToBackend } = useAuth();
  const [status, setStatus] = useState<'processing' | 'success' | 'error'>('processing');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const processedRef = useRef(false);

  useEffect(() => {
    // Prevent callback from being processed twice (React Strict Mode in development)
    if (processedRef.current) return;
    processedRef.current = true;

    const handleCallback = async () => {
      try {
        // Handle the OAuth callback
        const user = await userManager.signinRedirectCallback();

        if (!user || !user.access_token) {
          throw new Error('No access token received');
        }

        // Send ID token to backend for validation
        await sendTokenToBackend(user.id_token!);

        setStatus('success');

        // Redirect to auth demo page after a short delay
        setTimeout(() => {
          navigate('/auth-demo', { replace: true });
        }, 1000);

      } catch (error) {
        console.error('Error handling OAuth callback:', error);
        setStatus('error');
        setErrorMessage(error instanceof Error ? error.message : 'Unknown error occurred');

        // Redirect to home page after error
        setTimeout(() => {
          navigate('/', { replace: true });
        }, 3000);
      }
    };

    handleCallback();
  }, [navigate, sendTokenToBackend]);

  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      {status === 'processing' && (
        <div>
          <h2>Processing login...</h2>
          <p>Please wait while we complete your authentication.</p>
        </div>
      )}

      {status === 'success' && (
        <div>
          <h2 style={{ color: 'green' }}>Login successful!</h2>
          <p>Redirecting to dashboard...</p>
        </div>
      )}

      {status === 'error' && (
        <div>
          <h2 style={{ color: 'red' }}>Login failed</h2>
          <p>{errorMessage}</p>
          <p>Redirecting to home page...</p>
        </div>
      )}
    </div>
  );
}

export default AuthCallback;
