import { Routes, Route } from 'react-router-dom';
import HelloPage from './pages/HelloPage';
import FormPage from './pages/FormPage';

function App() {
  return (
    <div>
      <h1>Welcome to the Monorepo App</h1>
      <Routes>
        <Route path="/" element={<div>Home Page</div>} />
        <Route path="/hello" element={<HelloPage />} />
        <Route path="/form" element={<FormPage />} />
      </Routes>
    </div>
  );
}

export default App;
