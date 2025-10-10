import { Routes, Route } from 'react-router-dom';
import HelloPage from './pages/HelloPage';

function App() {
  return (
    <div>
      <h1>Welcome to the Monorepo App</h1>
      <Routes>
        <Route path="/" element={<div>Home Page</div>} />
        <Route path="/hello" element={<HelloPage />} />
      </Routes>
    </div>
  );
}

export default App;
