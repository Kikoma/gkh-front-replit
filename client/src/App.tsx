import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ProtectedRoute } from "@/components/layout/protected-route";
import { MainLayout } from "@/components/layout/main-layout";
import LoginPage from "@/pages/login";
import RegisterPage from "@/pages/register";
import ProfilePage from "@/pages/profile";
import DashboardPage from "@/pages/dashboard";
import HousesPage from "@/pages/houses";
import NotFound from "@/pages/not-found";
import { useAuthStore } from "@/lib/auth-store";

function Router() {
  const { isAuthenticated } = useAuthStore();

  return (
    <div className="min-h-screen">
      <Switch>
        <Route path="/" component={isAuthenticated ? DashboardPage : LoginPage} />
        <Route path="/login" component={LoginPage} />
        <Route path="/register" component={RegisterPage} />
        <Route path="/dashboard">
          <ProtectedRoute>
            <MainLayout>
              <DashboardPage />
            </MainLayout>
          </ProtectedRoute>
        </Route>
        <Route path="/directories/houses">
          <ProtectedRoute>
            <MainLayout>
              <HousesPage />
            </MainLayout>
          </ProtectedRoute>
        </Route>
        <Route path="/profile">
          <ProtectedRoute>
            <MainLayout>
              <ProfilePage />
            </MainLayout>
          </ProtectedRoute>
        </Route>
        <Route component={NotFound} />
      </Switch>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
