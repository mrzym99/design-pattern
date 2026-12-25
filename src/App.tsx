import { Route, Routes } from 'react-router';
import HomePage from './pages/HomePage';
import PatternPage from './pages/PatternPage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/:category/:patternId" element={<PatternPage />} />
      <Route path="*" element={<HomePage />} />
    </Routes>
  );
}
