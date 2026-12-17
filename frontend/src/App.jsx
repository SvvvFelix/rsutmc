import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./components/SideBar";
import ProtectedRoute from "./components/ProtectedRoute";
import DashboardPage from "./pages/DashboardPage";
import LoginPage from "./pages/LoginPage";
import NotFound from "./pages/NotFound";
import BedPage from "./pages/BedPage";
import ObatPage from "./pages/ObatPage";

import "../src/styles/Sidebar.css";
import { PoliPage } from "./pages/PoliPage";
import FarmasiPage from "./pages/FarmasiPage";
import BedahPage from "./pages/BedahPage";
import AntrianFarmasiPage from "./pages/AntrianFarmasiPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Login - tidak pakai sidebar */}
        <Route path="/login" element={<LoginPage />} />

        {/* Antrian farmasi - layar penuh, tanpa sidebar & tanpa .main-content */}
        <Route
          path="/antrian/farmasi"
          element={
            <ProtectedRoute>
              <AntrianFarmasiPage />
            </ProtectedRoute>
          }
        />

        {/* Layout dengan sidebar - semua route di sini protected */}
        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <div className="app-layout">
                <Sidebar />
                <main className="main-content">
                  <Routes>
                    <Route path="/" element={<DashboardPage />} />
                    <Route path="/bed" element={<BedPage />} />
                    <Route path="/poli" element={<PoliPage />} />
                    <Route path="/farmasi" element={<FarmasiPage />} />
                    <Route path="/bedah" element={<BedahPage />} />
                    <Route path="/farmasi/obat" element={<ObatPage />} />
                    <Route path="*" element={<NotFound />} />
                  </Routes>
                </main>
              </div>
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}