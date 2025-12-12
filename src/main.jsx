import { StrictMode, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter as Router } from "react-router-dom";
import App from "./App.jsx";

import "aos/dist/aos.css";
import AOS from "aos";

function Root() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // длительность анимации
      once: false      // запускать анимацию один раз
    });
  }, []);

  return (
    <Router>
      <StrictMode>
        <App />
      </StrictMode>
    </Router>
  );
}

createRoot(document.getElementById("root")).render(<Root />);