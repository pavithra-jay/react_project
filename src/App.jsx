import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar_temp.jsx";
import Footer from "./pages/Footer.jsx";
import Home from "./pages/Home.jsx";
import Cart from "./pages/Cart.jsx";
import Wishlist from "./pages/Wishlist.jsx";
import Checkout from "./pages/Checkout.jsx";
import Login from "./auth/Login.jsx";
import Signup from "./auth/Signup.jsx";
import About from "./pages/About.jsx";
import Careers from "./pages/Careers.jsx";
import Contact from "./pages/Contact.jsx";
import FAQs from "./pages/FAQs.jsx";
import Privacy from "./pages/Privacy.jsx";
import Terms from "./pages/Terms.jsx";
import AdminDashboard from "./admin/AdminDashboard.jsx";

import ProtectedRoute from "./auth/ProtectedRouted.jsx";

export default function App() {
  const location = useLocation();

  const hideNavbarRoutes = ["/login", "/signup"];
  const hideNavbar = hideNavbarRoutes.includes(location.pathname);

  const hideFooterRoutes = ["/login", "/signup"];
  const hideFooter = hideFooterRoutes.includes(location.pathname);

  return (
    <>
      {!hideNavbar && <Navbar />}

      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/" element={<Home />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/cart" element={<Cart />} />
       
        <Route path="/checkout" element={<Checkout />} />

        <Route path="/about" element={<About/>} />
        <Route path="/career" element={<Careers />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/FAQs" element={<FAQs />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/privacy" element={<Privacy />} />
        

       <Route path="/admin" element={
          <ProtectedRoute allowedRole="admin">
            <AdminDashboard/>
          </ProtectedRoute>
        } />
      </Routes>

      {!hideFooter && <Footer />}
    </>
  );
}
