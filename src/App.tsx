import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ROUTE_PATHS } from "@/lib/index";
import { XLayout } from "@/components/XLayout";
import { ScrollToTop } from "@/components/ScrollToTop";
import { NotificationProvider } from "@/components/NotificationSystem";
import { RealTimeProvider } from "@/components/RealTimeSystem";
import { RefreshProvider } from "@/contexts/RefreshContext";
import { UserInteractionsProvider } from "@/contexts/UserInteractionsContext";
import { PostDistributionProvider } from "@/contexts/PostDistributionContext";
import { ReplyProvider } from "@/contexts/ReplyContext";
import { UniversalPostActionsProvider } from "@/contexts/UniversalPostActionsContext";
import Home from "@/pages/Home";
import Marketplace from "@/pages/Marketplace";
import Social from "@/pages/Social";
import Clubs from "@/pages/Clubs";
import ClubDetail from "@/pages/ClubDetail";
import Profile from "@/pages/Profile";
import Messages from "@/pages/Messages";
import Publish from "@/pages/Publish";
import ToolDetail from "@/pages/ToolDetail";
import Analytics from "@/pages/Analytics";
import EnhancedDashboard from "@/pages/EnhancedDashboard";
import Notifications from "@/pages/Notifications";
import Login from "@/pages/Login";
import Signup from "@/pages/Signup";
import Saved from "@/pages/Saved";
import Settings from "@/pages/Settings";
import Premium from "@/pages/Premium";
import SearchPage from "@/pages/SearchPage";
import SearchResultsPage from "@/pages/SearchResultsPage";
import HelpCentre from "@/pages/HelpCentre";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      retry: 1,
    },
  },
});

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <NotificationProvider>
          <RealTimeProvider>
            <RefreshProvider>
              <UserInteractionsProvider>
                <PostDistributionProvider>
                  <ReplyProvider>
                    <UniversalPostActionsProvider>
                  <Toaster />
                <Sonner position="top-right" expand={false} richColors />
                <BrowserRouter>
              <ScrollToTop />
          <XLayout>
            <Routes>
              <Route path={ROUTE_PATHS.HOME} element={<Social />} />
              <Route path={ROUTE_PATHS.SOCIAL} element={<Social />} />
              <Route path={ROUTE_PATHS.CLUBS} element={<Clubs />} />
              <Route path={ROUTE_PATHS.CLUB_DETAIL} element={<ClubDetail />} />
              <Route path={ROUTE_PATHS.AI_NETWORK} element={<Marketplace />} />
              <Route path={ROUTE_PATHS.MARKETPLACE} element={<Navigate to={ROUTE_PATHS.AI_NETWORK} replace />} />
              <Route path={ROUTE_PATHS.PROFILE} element={<Profile />} />
              <Route path={ROUTE_PATHS.MESSAGES} element={<Messages />} />
              <Route path={ROUTE_PATHS.PUBLISH} element={<Publish />} />
              <Route path={ROUTE_PATHS.TOOL_DETAIL} element={<ToolDetail />} />
              <Route path={ROUTE_PATHS.SAVED} element={<Saved />} />
              <Route path={ROUTE_PATHS.SETTINGS} element={<Settings />} />
              <Route path={ROUTE_PATHS.PREMIUM} element={<Premium />} />
              <Route path={ROUTE_PATHS.ANALYTICS} element={<Analytics />} />
              <Route path={ROUTE_PATHS.DASHBOARD} element={<EnhancedDashboard />} />
              <Route path={ROUTE_PATHS.NOTIFICATIONS} element={<Notifications />} />
              <Route path={ROUTE_PATHS.LOGIN} element={<Login />} />
              <Route path={ROUTE_PATHS.SIGNUP} element={<Signup />} />
              <Route path={ROUTE_PATHS.SEARCH} element={<SearchPage />} />
              <Route path={ROUTE_PATHS.SEARCH_RESULTS} element={<SearchResultsPage />} />
              <Route path={ROUTE_PATHS.HELP_CENTRE} element={<HelpCentre />} />
              
              <Route
                path="*" 
                element={
                  <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
                    <h1 className="text-4xl font-bold mb-4 text-foreground">404</h1>
                    <p className="text-muted-foreground mb-8">The page you are looking for does not exist in JD Chase.</p>
                    <a 
                      href={ROUTE_PATHS.HOME} 
                      className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity font-medium"
                    >
                      Back to Home
                    </a>
                  </div>
                } 
              />
            </Routes>
          </XLayout>
                </BrowserRouter>
                    </UniversalPostActionsProvider>
                  </ReplyProvider>
                </PostDistributionProvider>
              </UserInteractionsProvider>
            </RefreshProvider>
          </RealTimeProvider>
        </NotificationProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;