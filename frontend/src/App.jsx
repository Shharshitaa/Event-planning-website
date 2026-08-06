import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/login";
import Register from "./pages/Register";
import Vendors from "./pages/Vendors";
import WeddingVenues from "./pages/WeddingVenues";
import Booking from "./pages/Booking";
import Contact from "./pages/Contact";
import AIPlanner from "./pages/AIPlanner";
import Dashboard from "./pages/Dashboard";
import VendorDashboard from "./pages/VendorDashboard";
import ComingSoon from "./pages/ComingSoon";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/vendors" element={<Vendors />} />
        <Route path="/weddingvenues" element={<WeddingVenues />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/aiplanner" element={<AIPlanner />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/vendor-dashboard" element={<VendorDashboard />} />
        <Route path="/photography" element={<ComingSoon title="Photography" />} />
        <Route path="/decoration" element={<ComingSoon title="Decoration" />} />
        <Route path="/catering" element={<ComingSoon title="Catering" />} />
        <Route path="/makeup" element={<ComingSoon title="Makeup Artist" />} />
        <Route path="/dj" element={<ComingSoon title="DJ Services" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;