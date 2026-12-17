import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import About from "./pages/About";
import Programs from "./pages/Programs";
import SignUp from "./pages/SignUp";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import DashboardPage from "./pages/DashboardPage";
import ProfilePage from "./pages/ProfilePage";
import VerifyEmailPage from "./pages/VerifyEmailPage";
import LoginPage from "./LoginPage";
import AdminLogin from "./pages/AdminLogin";
import Dashboard from "./pages/admin/Dashboard";
import Mentors from "./pages/admin/Mentors";
import Mentees from "./pages/admin/Mentees";
import Pairings from "./pages/admin/Pairings";
import AdminApplications from "./pages/AdminApplications";
import ApplicationDetail from "./pages/ApplicationDetail";
import { Navigate } from "react-router-dom";
import aboutShareImage from "@/assets/cb58.jpg";

const queryClient = new QueryClient();

const ScrollToTop = () => {
  const { pathname, search } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname, search]);

  return null;
};

const PublicPageMeta = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    const page = pathname === "/about" ? "About Rafiki" : pathname.startsWith("/program") ? "Programmes" : pathname === "/signup" || pathname === "/apply" ? "Apply" : pathname === "/contact" ? "Contact Rafiki" : "Home";
    document.title = `Rafikiz Mentorship | ${page}`;
    const description = 'Honest, experience-led mentorship from Frank "Rafiki" Molla, founder of Executive Connect. One-on-one, small groups of up to 12, and talks for teams. Apply today.';
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) { meta = document.createElement("meta"); meta.setAttribute("name", "description"); document.head.appendChild(meta); }
    meta.setAttribute("content", description);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", document.title);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", description);
    document.querySelector('meta[property="og:image"]')?.setAttribute("content", new URL(aboutShareImage, window.location.origin).href);
    document.querySelector('meta[name="twitter:image"]')?.setAttribute("content", new URL(aboutShareImage, window.location.origin).href);
  }, [pathname]);
  return null;
};

export const AppContent = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <ScrollToTop />
      <PublicPageMeta />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/programs" element={<Programs />} />
            <Route path="/programmes" element={<Programs />} />
            <Route path="/how-it-works" element={<Navigate to="/programmes" replace />} />
            <Route path="/testimonials" element={<Navigate to="/#testimonials" replace />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/apply" element={<SignUp />} />
            <Route path="/verify-email" element={<VerifyEmailPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin/dashboard" element={<Dashboard />} />
            <Route path="/admin/applications" element={<AdminApplications />} />
            <Route
              path="/admin/applications/:id"
              element={<ApplicationDetail />}
            />
            <Route path="/admin/mentors" element={<Mentors />} />
            <Route path="/admin/mentees" element={<Mentees />} />
            <Route path="/admin/pairings" element={<Pairings />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            {/* Protected Routes */}
            <Route element={<ProtectedRoute requireVerification={true} />}>
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/profile" element={<ProfilePage />} />
              {/* All routes nested here require login AND email verification */}
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
    </TooltipProvider>
  </QueryClientProvider>
);

const App = () => <BrowserRouter><AppContent /></BrowserRouter>;

export default App;
