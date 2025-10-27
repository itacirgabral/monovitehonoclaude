import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import HelloPage from './pages/HelloPage';
import FormPage from './pages/FormPage';
import AuthDemo from './pages/AuthDemo';
import AuthCallback from './pages/AuthCallback';

function App() {
  return (
    <AuthProvider>
      <div>
        <h1>Welcome to the Monorepo App</h1>
        <Routes>
          <Route path="/" element={<div>Home Page</div>} />
          <Route path="/hello" element={<HelloPage />} />
          <Route path="/form" element={<FormPage />} />
          <Route path="/auth-demo" element={<AuthDemo />} />
          <Route path="/auth/callback" element={<AuthCallback />} />
        </Routes>
      </div>
    </AuthProvider>
  );
}

export default App;
