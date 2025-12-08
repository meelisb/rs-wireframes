import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import MembersPage from "./pages/MembersPage";
import MemberDetailsPage from "./pages/MemberDetailsPage";
import SecurityServersPage from "./pages/SecurityServersPage";
import SecurityServerDetailsPage from "./pages/SecurityServerDetailsPage";
import ManagementRequestsPage from "./pages/ManagementRequestsPage"; // Import the new ManagementRequestsPage
import ManagementRequestDetailsPage from "./pages/ManagementRequestDetailsPage"; // Import the new ManagementRequestDetailsPage

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/members" element={<MembersPage />} />
          <Route path="/members/:memberId" element={<MemberDetailsPage />} />
          <Route path="/security-servers" element={<SecurityServersPage />} />
          <Route path="/security-servers/:serverCode" element={<SecurityServerDetailsPage />} />
          <Route path="/management-requests" element={<ManagementRequestsPage />} /> {/* Route for Management Requests Page */}
          <Route path="/management-requests/:requestId" element={<ManagementRequestDetailsPage />} /> {/* Route for Management Request Details Page */}
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;