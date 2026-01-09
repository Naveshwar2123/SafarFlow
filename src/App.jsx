import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import ResultsPage from './pages/ResultsPage';
import MyTripsPage from './pages/MyTripsPage';
import BookingPage from './pages/BookingPage';
import HotelDetailsPage from './pages/HotelDetailsPage';
import './styles/index.css'; // Restoring global styles

import { AuthProvider } from './context/AuthContext';
import AuthPage from './pages/AuthPage';

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="app">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/results" element={<ResultsPage />} />
            <Route path="/plans" element={<MyTripsPage />} />
            <Route path="/booking" element={<BookingPage />} />
            <Route path="/hotel/:id" element={<HotelDetailsPage />} />
            <Route path="/auth" element={<AuthPage />} />
          </Routes>
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
