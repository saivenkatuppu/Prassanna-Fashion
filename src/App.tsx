import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Portfolio from "./pages/Portfolio";
import Enroll from "./pages/Enroll";
import Register from "./pages/Register";
import Login from "./pages/Login";
import FreeConsultation from "./pages/FreeConsultation";
import NotFound from "./pages/NotFound";
import DashboardLayout from "./pages/dashboard/DashboardLayout";
import DashboardOverview from "./pages/dashboard/DashboardOverview";
import Webinars from "./pages/dashboard/Webinars";
import WebinarForm from "./pages/dashboard/WebinarForm";
import Registrations from "./pages/dashboard/Registrations";
import Analytics from "./pages/dashboard/Analytics";
import Trainers from "./pages/dashboard/Trainers";
import LiveSessions from "./pages/dashboard/LiveSessions";
import Settings from "./pages/dashboard/Settings";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/login" element={<Login />} />
          <Route path="/enroll" element={<Enroll />} />
          <Route path="/register" element={<Register />} />
          <Route path="/free-consultation" element={<FreeConsultation />} />

          {/* Dashboard Routes */}
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<DashboardOverview />} />
            <Route path="webinars" element={<Webinars />} />
            <Route path="webinars/new" element={<WebinarForm />} />
            <Route path="registrations" element={<Registrations />} />
            <Route path="trainers" element={<Trainers />} />
            <Route path="live-sessions" element={<LiveSessions />} />
            <Route path="settings" element={<Settings />} />
            <Route path="analytics" element={<Analytics />} />
          </Route>
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
