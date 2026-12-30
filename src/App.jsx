import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import WhatsAppButton from './components/WhatsAppButton/WhatsAppButton';
import ScrollToTopButton from './components/ScrollToTopButton/ScrollToTopButton';
import Home from './pages/Home/Home';
import Prestations from './pages/Prestations/Prestations';
import Galerie from './pages/Galerie/Galerie';
import About from './pages/About/About';
import Reservation from './pages/Reservation/Reservation';
import Admin from './pages/Admin/Admin';
import Dashboard from './pages/Admin/Dashboard/Dashboard';
import GestionPrestations from './pages/Admin/GestionPrestations/GestionPrestations';
import GestionGalerie from './pages/Admin/GestionGalerie/GestionGalerie';
import GestionCarrousel from './pages/Admin/GestionCarrousel/GestionCarrousel';
import GestionReservations from './pages/Admin/GestionReservations/GestionReservations';
import NotFound from './pages/NotFound/NotFound';
import './App.css';

function PublicLayout() {
  return (
    <div className="app-shell">
      <Header />
      <main className="app-main">
        <Outlet />
      </main>
      <Footer />
      <ScrollToTopButton />
      <WhatsAppButton />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/prestations" element={<Prestations />} />
          <Route path="/galerie" element={<Galerie />} />
          <Route path="/a-propos" element={<About />} />
          <Route path="/reservation" element={<Reservation />} />
          <Route path="*" element={<NotFound />} />
        </Route>

        <Route path="/admin" element={<Admin />}>
          <Route index element={<Dashboard />} />
          <Route path="prestations" element={<GestionPrestations />} />
          <Route path="galerie" element={<GestionGalerie />} />
          <Route path="carrousel" element={<GestionCarrousel />} />
          <Route path="reservations" element={<GestionReservations />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
