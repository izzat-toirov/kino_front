import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import MovieDetailPage from './pages/MovieDetailPage';
import WatchPage from './pages/WatchPage';
import GenrePage from './pages/GenrePage';
import LoginPage from './pages/LoginPage';
import ProfilePage from './pages/ProfilePage';


export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/movie/:id" element={<MovieDetailPage />} />
      <Route path="/watch/:episodeId" element={<WatchPage />} />
      <Route path="/genre/:id" element={<GenrePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/profile" element={<ProfilePage />} />
    </Routes>
  );
}
