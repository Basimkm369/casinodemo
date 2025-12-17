import { lazy, Suspense } from 'react';
import './styles/main.scss';

const Dashboard = lazy(() => import('./pages/Dashboard/Dashboard'));

function App() {
  return (
    <Suspense fallback={<div className="app-loading">Loading...</div>}>
      <Dashboard />
    </Suspense>
  );
}

export default App;
