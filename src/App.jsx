import { Routes, Route } from "react-router-dom";
import { useState } from "react";
import { Analytics } from "@vercel/analytics/react";
import InquiryModal from "./components/Modals/InquiryModal";
import Navbar from "./components/Navbar/Navbar";
import Menu from "./components/Menu/Menu";
import Home from "./components/Home/Home";
import About from "./components/About/About";
import Footer from "./components/Footer/Footer";



function App() {
  const [modalOpen, setModalOpen] = useState(false);
  return (
    <div className="app-container">
      <Navbar onOpenInquiry={() => setModalOpen(true)} />

      <Routes>
        <Route
          path="/"
          element={<Home onOpenInquiry={() => setModalOpen(true)} />}
        />
        <Route
          path="/about"
          element={<About onOpenInquiry={() => setModalOpen(true)} />}
        />
        <Route
          path="/menu"
          element={<Menu onOpenInquiry={() => setModalOpen(true)} />}
        />
      </Routes>
      <Footer onOpenInquiry={() => setModalOpen(true)} />
      <InquiryModal open={modalOpen} onClose={() => setModalOpen(false)} />
        <Analytics />
    </div>
  );
}

export default App;
