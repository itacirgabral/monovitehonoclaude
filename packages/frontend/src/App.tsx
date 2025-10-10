import { Routes, Route } from 'react-router-dom';

function App() {
  return (
    <div>
      <h1>Welcome to the Monorepo App</h1>
      <Routes>
        <Route path="/" element={<div>Home Page</div>} />
      </Routes>
    </div>
  );
}

export default App;
