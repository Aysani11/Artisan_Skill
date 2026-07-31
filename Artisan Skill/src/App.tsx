import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navigation } from "@/components/Navigation";
import { LandingPage } from "@/pages/LandingPage";
import { AuthPage } from "@/pages/AuthPage";
import { SearchPage } from "@/pages/SearchPage";
import { ArtisanProfilePage } from "@/pages/ArtisanProfilePage";
import { CustomerDashboard } from "@/pages/CustomerDashboard";
import { ArtisanDashboard } from "@/pages/ArtisanDashboard";
import { AdminDashboard } from "@/pages/AdminDashboard";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-background">
        <Navigation />
        <main>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/artisan/:id" element={<ArtisanProfilePage />} />
            <Route path="/customer" element={<CustomerDashboard />} />
            <Route path="/artisan" element={<ArtisanDashboard />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
