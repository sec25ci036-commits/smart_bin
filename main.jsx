
import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";

import Hero from "./smartbin-hero-react/Hero";
import About from "./smartbin-hero-react/About";
import { Background, Product } from "./smartbin-hero-react/Pages";
import Insights from "./smartbin-hero-react/Insights";
import Demo from "./smartbin-hero-react/Demo";
import SiteEffects from "./smartbin-hero-react/SiteEffects";

function App() {
  const [page, setPage] = useState(window.location.hash);

  useEffect(() => {
    const change = () => {
      setPage(window.location.hash);
      window.scrollTo(0, 0);
    };

    window.addEventListener("hashchange", change);

    return () => {
      window.removeEventListener("hashchange", change);
    };
  }, []);

  const pages = {
    "#background": <Background />,
    "#about": (
      <>
        <About />
        <Product />
      </>
    ),
    "#insights": <Insights />,
    "#demo": <Demo />,
  };

  return (
    <>
      <SiteEffects />

      {!pages[page] ? (
        <Hero />
      ) : (
        <div
          style={{
            minHeight: "100vh",
            background: "#1d3d50",
          }}
        >
          <a
            href="#home"
            style={{
              display: "inline-block",
              padding: "20px 6vw",
              color: "#9ccbd9",
            }}
          >
            ← Back to Home
          </a>

          {pages[page]}
        </div>
      )}
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
