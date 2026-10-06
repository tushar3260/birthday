import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import LandingPage from "./pages/LandingPage";
import MemoriesPage from "./pages/MemoriesPage";
import MessagePage from "./pages/MessagePage";
import FinalPage from "./pages/FinalPage";
import { GlobalAudio } from "./components/GlobalAudio";

export default function App() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-transparent overflow-hidden text-gray-800 font-poppins">
      <GlobalAudio />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/memories" element={<MemoriesPage />} />
          <Route path="/message" element={<MessagePage />} />
          <Route path="/final" element={<FinalPage />} />
        </Routes>
      </AnimatePresence>
    </div>
  );
}
