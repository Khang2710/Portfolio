import { BrowserRouter, Routes, Route } from 'react-router';
import HomePage from '../pages/Home';
import ProjectDetailPage from '../pages/ProjectDetail';
import { Toaster } from 'sonner';

export default function App() {
  return (
    <BrowserRouter>
      <Toaster richColors position="top-right" />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/projects/:id" element={<ProjectDetailPage />} />
      </Routes>
    </BrowserRouter>
  );
}
