import { Navigate, Route, Routes } from 'react-router-dom';
import { AppLayout } from './components/layouts/AppLayout';
import { DashboardPage } from './features/dashboard/DashboardPage';
import { ApodGalleryPage } from './features/apod/pages/ApodGalleryPage';
import { AsteroidTrackerPage } from './features/asteroids/pages/AsteroidTrackerPage';
import { ApodExplorerPage } from './features/apod/pages/ApodExplorerPage';

function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/apod" element={<ApodExplorerPage />} />
        <Route path="/gallery" element={<ApodGalleryPage />} />
        <Route path="/asteroids" element={<AsteroidTrackerPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

export default App;