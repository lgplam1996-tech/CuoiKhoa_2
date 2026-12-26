import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import TourDetail from './pages/TourDetail';
import Admin from './pages/admin/Admin';

export default function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/tour/:id" element={<TourDetail />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </>
  );
}
