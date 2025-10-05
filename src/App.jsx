import "./App.css";
import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { ReactLenis } from "@studio-freight/react-lenis";

import Home from "./pages/Home/Home";
import Work from "./pages/Work/Work";
import Finance from "./pages/Finance/Finance";
import Portfolio from "./pages/Portfolio/Portfolio";
import StockPrediction from "./pages/StockPrediction/StockPrediction";
import { LanguageProvider } from "./contexts/LanguageContext";

function App() {
  const location = useLocation();

  return (
    <LanguageProvider>
      <ReactLenis root>
        <div className="app">
          <AnimatePresence mode="wait" initial={false}>
            <Routes location={location} key={location.pathname}>
              <Route index element={<Home />} />
              <Route path="/work" element={<Work />} />
              <Route path="/finance" element={<Finance />} />
              <Route path="/portfolio" element={<Portfolio />} />
              <Route path="/stock-prediction" element={<StockPrediction />} />
            </Routes>
          </AnimatePresence>
        </div>
      </ReactLenis>
    </LanguageProvider>
  );
}

export default App;
