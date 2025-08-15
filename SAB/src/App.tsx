import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Purpose from "./pages/Purpose";
import How from "./pages/How";
import BookSpeaker from "./pages/BookSpeaker";
import BecomeSpeaker from "./pages/BecomeSpeaker";
import DiscoverSpeakers from "./pages/DiscoverSpeakers";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/purpose" element={<Purpose />} />
          <Route path="/how" element={<How />} />
          <Route path="/book-speaker" element={<BookSpeaker />} />
          <Route path="/become-speaker" element={<BecomeSpeaker />} />
          <Route path="/discover-speakers" element={<DiscoverSpeakers />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
