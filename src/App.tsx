import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./components/Sidebar"; // Import the Sidebar
import NotFound from "./pages/NotFound";
import MembersPage from "./pages/MembersPage";
import MemberDetailsPage from "./pages/MemberDetailsPage";
import SecurityServersPage from "./pages/SecurityServersPage";
import SecurityServerDetailsPage from "./pages/SecurityServerDetailsPage";
import ManagementRequestsPage from "./pages/ManagementRequestsPage";
import ManagementRequestDetailsPage from "./pages/ManagementRequestDetailsPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <div className="flex min-h-screen bg-background">
          <Sidebar />
          <main className="flex-1 overflow-auto">
            <Routes>
              <Route path="/" element={<Navigate to="/members" replace />} /> {/* Redirect root to /members */}
              <Route path="/members" element={<MembersPage />} />
              <Route path="/members/:memberId" element={<MemberDetailsPage />} />
              <Route path="/security-servers" element={<SecurityServersPage />} />
              <Route path="/security-servers/:serverCode" element={<SecurityServerDetailsPage />} />
              <Route path="/management-requests" element={<ManagementRequestsPage />} />
              <Route path="/management-requests/:requestId" element={<ManagementRequestDetailsPage />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
        </div>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;