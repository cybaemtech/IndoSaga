import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useState } from "react";
import Auth0ProviderWrapper from "@/components/auth0-provider";
import { useAuthSync } from "@/hooks/use-auth-sync";

import Navigation from "@/components/navigation";
import CartModal from "@/components/cart-modal";
import WishlistModal from "@/components/wishlist-modal";
import HelpdeskModal from "@/components/helpdesk-modal";
import AppointmentModal from "@/components/appointment-modal";
import VideoCallModal from "@/components/video-call-modal";
import FloatingChatbot from "@/components/floating-chatbot";
import ScrollToTop from "@/components/scroll-to-top";
import RouteScrollToTop from "@/components/route-scroll-to-top";
import AuthRedirectHandler from "@/components/auth-redirect-handler";

// Pages
import Home from "@/pages/home";
import Products from "@/pages/products";
import ProductDetail from "@/pages/product-detail";
import Cart from "@/pages/cart";
import Wishlist from "@/pages/wishlist";
import Profile from "@/pages/profile";
import About from "@/pages/about";
import Contact from "@/pages/contact";
import Deals from "@/pages/deals";
import Login from "@/pages/login";
import Callback from "@/pages/callback";
import NotFound from "@/pages/not-found";
import AddressPage from "@/pages/address";
import PaymentPage from "@/pages/payment";
import CODPaymentPage from "@/pages/payment-cod";
import PaymentSuccessPage from "@/pages/payment-success";
import OrderSuccessPage from "@/pages/order-success";
import OrderCancelledPage from "@/pages/order-cancelled";
import CheckoutPage from "@/pages/checkout";

function AppContent() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isHelpdeskOpen, setIsHelpdeskOpen] = useState(false);
  const [isAppointmentOpen, setIsAppointmentOpen] = useState(false);
  const [isVideoCallOpen, setIsVideoCallOpen] = useState(false);
  const [videoCallDetails, setVideoCallDetails] = useState({
    appointmentId: "",
    customerName: "",
  });

  // Sync Auth0 user with server session when available
  useAuthSync();

  return (
    <div className="min-h-screen bg-warmWhite">
      <Navigation
        onCartClick={() => setIsCartOpen(true)}
        onWishlistClick={() => setIsWishlistOpen(true)}
      />

      <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="products" element={<Products />} />
            <Route path="product/:id" element={<ProductDetail />} />
            <Route path="cart" element={<Cart />} />
            <Route path="wishlist" element={<Wishlist />} />
            <Route path="profile" element={<Profile />} />
            <Route path="orders" element={<Profile />} />
            <Route path="about" element={<About />} />
            <Route path="contact" element={<Contact />} />
            <Route path="deals" element={<Deals />} />

            {/* Auth Routes */}
            <Route path="login" element={<Login />} />
            <Route path="callback" element={<Callback />} />

            {/* Checkout Flow Routes */}
            <Route path="checkout" element={<CheckoutPage />} />
            <Route path="address" element={<AddressPage />} />
            <Route path="payment" element={<PaymentPage />} />
            <Route path="payment/cod" element={<CODPaymentPage />} />
            <Route path="payment/success" element={<PaymentSuccessPage />} />
            <Route path="order-success" element={<OrderSuccessPage />} />
            <Route path="order-cancelled" element={<OrderCancelledPage />} />

            {/* 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>
      </main>

      {/* Modals */}
      <CartModal isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      <WishlistModal isOpen={isWishlistOpen} onClose={() => setIsWishlistOpen(false)} />
      <HelpdeskModal isOpen={isHelpdeskOpen} onClose={() => setIsHelpdeskOpen(false)} />
      <AppointmentModal isOpen={isAppointmentOpen} onClose={() => setIsAppointmentOpen(false)} />
      <VideoCallModal
        isOpen={isVideoCallOpen}
        onClose={() => setIsVideoCallOpen(false)}
        appointmentId={videoCallDetails.appointmentId}
        customerName={videoCallDetails.customerName}
      />

      {/* Floating Chatbot */}
      <FloatingChatbot
        onSupportClick={() => setIsHelpdeskOpen(true)}
        onBookCallClick={() => setIsAppointmentOpen(true)}
      />

      {/* Helpers */}
      <ScrollToTop />
      <RouteScrollToTop />
      <AuthRedirectHandler />
      <Toaster />
    </div>
  );
}

function App() {
  return (
    <Router basename="/IndoSaga">
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Auth0ProviderWrapper>
            <AppContent />
          </Auth0ProviderWrapper>
        </TooltipProvider>
      </QueryClientProvider>
    </Router>
  );
}

export default App;
