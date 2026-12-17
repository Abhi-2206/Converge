import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { SmoothScrollProvider } from './animations/SmoothScrollProvider';
import LandingPage from './pages/LandingPage';
import ComingSoonPage from './pages/ComingSoonPage';

export default function App() {
  return (
    <BrowserRouter>
      <SmoothScrollProvider>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route
            path="/events"
            element={
              <ComingSoonPage
                stepLabel="NEXT MODULE · EVENT DISCOVERY"
                title="Full Event Calendar"
                description="Live database-backed event discovery, filtering, and search will be connected in the next step."
              />
            }
          />
          <Route
            path="/events/:slug"
            element={
              <ComingSoonPage
                stepLabel="NEXT MODULE · EVENT DETAILS & BOOKING"
                title="Event Pass Checkout"
                description="Tier selection, atomic PostgreSQL seat reservation, and Razorpay checkout will be wired here next."
              />
            }
          />
          <Route
            path="/login"
            element={
              <ComingSoonPage
                stepLabel="READY TO WIRE · STEP 3 AUTH API"
                title="Sign In to Converge"
                description="This form will connect directly to our live POST /api/v1/auth/login endpoint with HttpOnly refresh cookies."
              />
            }
          />
          <Route
            path="/register"
            element={
              <ComingSoonPage
                stepLabel="READY TO WIRE · STEP 3 AUTH API"
                title="Create Your Converge Account"
                description="Attendee & Organizer signup will connect directly to POST /api/v1/auth/register."
              />
            }
          />
        </Routes>
      </SmoothScrollProvider>
    </BrowserRouter>
  );
}
