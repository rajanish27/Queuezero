import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { LandingPage } from './pages/LandingPage';
import { BookingDashboard } from './pages/BookingDashboard';
import { ConfirmationPage } from './pages/ConfirmationPage';
import { DownloadSuccessPage } from './pages/DownloadSuccessPage';
import { PatientDashboard } from './pages/PatientDashboard';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#f8f9fa] selection:bg-primary/10 selection:text-primary flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/book" element={<BookingDashboard />} />
            <Route path="/confirmation" element={<ConfirmationPage />} />
            <Route path="/download" element={<DownloadSuccessPage />} />
            <Route path="/dashboard" element={<PatientDashboard />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
