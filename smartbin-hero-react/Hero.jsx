
import { useEffect, useState } from "react";
import "./Hero.css";

import bin from "./bin.webp";
import epics from "./epics-logo.png";
import agsaimo from "./agsaimo.png";
import demoVideo from "./smartbin.mp4";

const tabs = [
  ["Home", "home"],
  ["Background", "background"],
  ["About & Product", "about"],
  ["Insights", "insights"],
  ["Demo", "demo"],
  ["Contact", "contact"],
];

const hardware = [
  {
    name: "Ultrasonic Sensor",
    short: "Fill-level detection",
    detail:
      "Measures the distance between the sensor and the waste surface to estimate how full the bin is.",
    purpose: "Monitors the amount of waste inside the bin.",
  },
  {
    name: "Load Cell",
    short: "Weight measurement",
    detail:
      "A load cell can measure the weight of waste placed inside the bin.",
    purpose: "Helps monitor waste weight.",
  },
  {
    name: "Gas Sensor",
    short: "Gas and odour monitoring",
    detail:
      "A gas sensor can detect selected gases around the waste area, depending on the sensor model.",
    purpose: "Helps identify potential odour or gas-related conditions.",
  },
  {
    name: "Microcontroller",
    short: "Processing unit",
    detail:
      "The microcontroller receives sensor readings and processes the information. ESP32 is a tentative choice and should be verified against the actual prototype.",
    purpose: "Coordinates sensor inputs and system logic.",
  },
  {
    name: "Battery / Power Unit",
    short: "Power supply",
    detail:
      "Supplies electrical power to the sensing and control components. The exact battery or solar configuration is yet to be confirmed.",
    purpose: "Powers the SmartBin electronics.",
  },
];

function Hero() {
  const [activeTab, setActiveTab] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedHardware, setSelectedHardware] = useState(null);
  const [fillLevel, setFillLevel] = useState(35);

  const status =
    fillLevel >= 80
      ? "FULL"
      : fillLevel >= 50
      ? "WARNING"
      : "NORMAL";

  const statusColor =
    fillLevel >= 80
      ? "#ef4444"
      : fillLevel >= 50
      ? "#f59e0b"
      : "#10b981";

  const simulatedAlert = {
    device: "SmartBin-01",
    fill_level: `${fillLevel}%`,
    status,
    message:
      status === "FULL"
        ? "Bin is full. Collection required."
        : status === "WARNING"
        ? "Bin is filling up. Monitor collection."
        : "Bin operating normally.",
    simulation: true,
  };

  useEffect(() => {
    const sections = tabs
      .map(([, id]) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveTab(entry.target.id);
          }
        });
      },
      { threshold: 0.35 }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const goToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
    setMenuOpen(false);
  };

  return (
    <main className="smartbin-site">
      {/* NAVIGATION */}
      <header className="site-nav">
        <a
          className="brand-mark"
          href="#home"
          onClick={() => setMenuOpen(false)}
        >
          <span className="brand-icon">S</span>
          <span>SMART<span>BIN</span></span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {tabs.map(([label, id]) => (
            <button
              key={id}
              className={activeTab === id ? "nav-link active" : "nav-link"}
              onClick={() => goToSection(id)}
            >
              {label}
            </button>
          ))}
        </nav>

        <button
          className="nav-cta"
          onClick={() => goToSection("demo")}
        >
          Explore Demo <span>↗</span>
        </button>
      </header>

      {/* HOME */}
      <section className="hero-section page-section" id="home">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            SMART WASTE MANAGEMENT
          </div>

          <h1>
            Waste smarter.
            <br />
            Live <span>greener.</span>
          </h1>

          <p className="hero-description">
            Introducing SmartBin — a smart waste-management concept
            designed to make waste monitoring more efficient through
            connected sensing and intelligent technology.
          </p>

          <div className="hero-actions">
            <button
              className="primary-button"
              onClick={() => goToSection("about")}
            >
              Explore Hardware <span>↗</span>
            </button>

            <button
              className="secondary-button"
              onClick={() => goToSection("demo")}
            >
              View Simulation <span>▷</span>
            </button>
          </div>

          <div className="hero-meta">
            <div>
              <strong>01</strong>
              <span>Smart monitoring</span>
            </div>
            <div>
              <strong>02</strong>
              <span>Connected concept</span>
            </div>
            <div>
              <strong>03</strong>
              <span>Sustainable future</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-label visual-label-top">
            <span className="live-dot" />
            SMARTBIN PROTOTYPE
          </div>

          <div className="hero-image-frame">
            <div className="image-glow" />
            <img src={bin} alt="SmartBin product prototype" />
          </div>

          <div className="visual-caption">
            <span>SMART WASTE SOLUTION</span>
            <span>01 / PRODUCT</span>
          </div>

          <div className="floating-note">
            <span className="note-icon">✳</span>
            <div>
              <strong>Smarter disposal</strong>
              <small>Technology for cleaner spaces</small>
            </div>
          </div>
        </div>

        <div className="hero-bottom">
          <span>DESIGNED FOR A CLEANER TOMORROW</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </section>

      {/* BACKGROUND */}
      <section className="background-section page-section" id="background">
        <div className="section-heading">
          <span className="section-kicker">01 — THE CHALLENGE</span>
          <h2>
            Rethinking the way
            <br />
            we manage <span>waste.</span>
          </h2>
        </div>

        <div className="background-content">
          <div className="background-intro">
            <span className="large-index">01</span>
            <h3>The problem starts with what we cannot see.</h3>
          </div>

          <div className="background-text">
            <p>
              Traditional waste bins often depend on manual checking.
              This can make it difficult to know when a bin needs attention.
            </p>
            <p>
              Delayed monitoring can lead to overflowing bins, unpleasant
              surroundings, and inefficient collection routines.
            </p>
            <p>
              SmartBin explores how sensing technology can support better
              awareness of waste conditions and help improve waste-management
              decisions.
            </p>
          </div>
        </div>

        <div className="problem-grid">
          <article className="problem-card">
            <span>01</span>
            <h3>Manual monitoring</h3>
            <p>Bins may need to be checked manually to identify their status.</p>
          </article>

          <article className="problem-card">
            <span>02</span>
            <h3>Overflow concerns</h3>
            <p>Late identification can result in overflowing waste bins.</p>
          </article>

          <article className="problem-card">
            <span>03</span>
            <h3>Limited awareness</h3>
            <p>Without monitoring, waste conditions can be difficult to track.</p>
          </article>
        </div>
      </section>

      {/* ABOUT AND PRODUCT */}
      <section className="product-section page-section" id="about">
        <div className="section-heading">
          <span className="section-kicker">02 — PRODUCT ANATOMY</span>
          <h2>
            Meet your new
            <br />
            <span>smart waste companion.</span>
          </h2>
          <p>
            Explore the key components planned for the SmartBin system.
            Select a marker to learn what each component does.
          </p>
        </div>

        <div className="product-layout">
          <div className="product-image-panel">
            <div className="product-panel-label">
              <span>HARDWARE OVERVIEW</span>
              <span>INTERACTIVE</span>
            </div>

            <img src={bin} alt="SmartBin hardware overview" />

            <button
              className="hotspot hotspot-one"
              onClick={() => setSelectedHardware(hardware[0])}
              aria-label="Ultrasonic sensor information"
            >
              +
            </button>

            <button
              className="hotspot hotspot-two"
              onClick={() => setSelectedHardware(hardware[1])}
              aria-label="Load cell information"
            >
              +
            </button>

            <button
              className="hotspot hotspot-three"
              onClick={() => setSelectedHardware(hardware[2])}
              aria-label="Gas sensor information"
            >
              +
            </button>

            <button
              className="hotspot hotspot-four"
              onClick={() => setSelectedHardware(hardware[3])}
              aria-label="Microcontroller information"
            >
              +
            </button>

            <button
              className="hotspot hotspot-five"
              onClick={() => setSelectedHardware(hardware[4])}
              aria-label="Power unit information"
            >
              +
            </button>

            <p className="hotspot-hint">
              SELECT A + MARKER TO EXPLORE
            </p>
          </div>

          <div className="hardware-details">
            <span className="section-kicker">COMPONENT DIRECTORY</span>

            {hardware.map((item, index) => (
              <button
                className="hardware-row"
                key={item.name}
                onClick={() => setSelectedHardware(item)}
              >
                <span className="hardware-number">
                  0{index + 1}
                </span>
                <span className="hardware-info">
                  <strong>{item.name}</strong>
                  <small>{item.short}</small>
                </span>
                <span className="hardware-arrow">↗</span>
              </button>
            ))}

            <div className="hardware-note">
              Component models and specifications will be updated
              after the physical hardware is confirmed.
            </div>
          </div>
        </div>

        <div className="architecture-heading">
          <span className="section-kicker">SYSTEM WORKFLOW</span>
          <h3>From sensing to action.</h3>
          <p>
            A conceptual overview of how the SmartBin system is intended
            to work.
          </p>
        </div>

        <div className="architecture-grid">
          <article className="architecture-card">
            <span className="architecture-number">01</span>
            <div className="architecture-icon">⌁</div>
            <h3>Edge Sensing</h3>
            <p>
              Sensors collect information such as waste level, weight,
              and selected gas conditions.
            </p>
            <small>DATA COLLECTION</small>
          </article>

          <div className="architecture-connector">→</div>

          <article className="architecture-card">
            <span className="architecture-number">02</span>
            <div className="architecture-icon">⌘</div>
            <h3>Data Processing</h3>
            <p>
              A microcontroller processes sensor information and prepares
              the system response.
            </p>
            <small>INFORMATION PROCESSING</small>
          </article>

          <div className="architecture-connector">→</div>

          <article className="architecture-card">
            <span className="architecture-number">03</span>
            <div className="architecture-icon">↗</div>
            <h3>Alerts & Monitoring</h3>
            <p>
              The intended system can communicate bin status and help
              users identify when attention is needed.
            </p>
            <small>STATUS COMMUNICATION</small>
          </article>
        </div>

        <p className="architecture-disclaimer">
          Conceptual architecture — the actual communication method and
          cloud integration depend on the final implementation.
        </p>
      </section>

      {/* INSIGHTS */}
      <section className="insights-section page-section" id="insights">
        <div className="section-heading">
          <span className="section-kicker">03 — PROJECT INSIGHTS</span>
          <h2>
            Built around a
            <br />
            <span>smarter idea.</span>
          </h2>
        </div>

        <div className="insights-layout">
          <div className="insights-main">
            <span className="insight-symbol">✳</span>
            <h3>Technology with a purpose.</h3>
            <p>
              SmartBin brings together sensing, processing, and waste
              monitoring concepts to explore a more informed approach
              to everyday waste disposal.
            </p>
          </div>

          <div className="insights-side">
            <article>
              <span>01 / DESIGN</span>
              <h3>Practical thinking</h3>
              <p>
                A product concept focused on usability and the needs
                of everyday waste management.
              </p>
            </article>

            <article>
              <span>02 / TECHNOLOGY</span>
              <h3>Connected components</h3>
              <p>
                Multiple sensing components can work together to provide
                a better picture of bin conditions.
              </p>
            </article>

            <article>
              <span>03 / IMPACT</span>
              <h3>Cleaner surroundings</h3>
              <p>
                Better waste awareness can support more organised
                collection and disposal practices.
              </p>
            </article>
          </div>
        </div>

        <div className="insight-banner">
          <span>PROJECT STATUS</span>
          <strong>Prototype and system development</strong>
          <p>
            This website presents the project concept. It does not currently
            display verified live sensor readings.
          </p>
        </div>
      </section>

      {/* DEMO */}
      <section className="demo-section page-section" id="demo">
        <div className="section-heading">
          <span className="section-kicker">04 — INTERACTIVE DEMO</span>
          <h2>
            See the system
            <br />
            <span>in action.</span>
          </h2>
          <p>
            Adjust the simulated waste level and see how the interface
            could respond to different bin conditions.
          </p>
        </div>

        <div className="simulation-warning">
          <span className="simulation-dot" />
          SIMULATION MODE — NOT CONNECTED TO LIVE HARDWARE
        </div>

        <div className="simulator">
          <div className="simulator-left">
            <div className="simulator-topline">
              <span>BIN STATUS PREVIEW</span>
              <span>DEVICE / 01</span>
            </div>

            <div
              className="status-ring"
              style={{
                "--status-color": statusColor,
                "--fill": fillLevel * 3.6,
              }}
            >
              <div className="status-ring-inner">
                <strong>{fillLevel}%</strong>
                <span>FILL LEVEL</span>
              </div>
            </div>

            <div className="status-result">
              <span
                className="status-indicator"
                style={{ background: statusColor }}
              />
              <strong style={{ color: statusColor }}>{status}</strong>
            </div>

            <p className="simulator-description">
              This is an illustrative interface preview. The displayed
              status is calculated from the slider, not from actual sensors.
            </p>
          </div>

          <div className="simulator-right">
            <div className="simulator-topline">
              <span>CONTROL PANEL</span>
              <span>MANUAL INPUT</span>
            </div>

            <label className="slider-label" htmlFor="fill-slider">
              Simulated waste level
              <strong>{fillLevel}%</strong>
            </label>

            <input
              id="fill-slider"
              className="fill-slider"
              type="range"
              min="0"
              max="100"
              value={fillLevel}
              onChange={(event) => setFillLevel(Number(event.target.value))}
              style={{
                "--slider-progress": `${fillLevel}%`,
                "--status-color": statusColor,
              }}
            />

            <div className="slider-scale">
              <span>0% — Empty</span>
              <span>100% — Full</span>
            </div>

            <div className="simulated-response">
              <span className="response-label">SYSTEM RESPONSE PREVIEW</span>

              <div className="response-row">
                <span>LED indicator</span>
                <strong style={{ color: statusColor }}>
                  {status === "FULL"
                    ? "RED"
                    : status === "WARNING"
                    ? "AMBER"
                    : "GREEN"}
                </strong>
              </div>

              <div className="response-row">
                <span>Collection status</span>
                <strong>
                  {status === "FULL"
                    ? "REQUIRED"
                    : status === "WARNING"
                    ? "MONITOR"
                    : "NOT REQUIRED"}
                </strong>
              </div>

              <div className="response-row">
                <span>Lid lock preview</span>
                <strong>
                  {status === "FULL" ? "LOCK PREVIEW" : "UNLOCK PREVIEW"}
                </strong>
              </div>
            </div>

            <div className="alert-preview">
              <div className="alert-heading">
                <span>SIMULATED ALERT PAYLOAD</span>
                <span>JSON</span>
              </div>
              <pre>{JSON.stringify(simulatedAlert, null, 2)}</pre>
            </div>

            <button
              className="reset-button"
              onClick={() => setFillLevel(35)}
            >
              ↺ Reset simulation
            </button>
          </div>
        </div>

        <div className="demo-video">
          <div className="video-heading">
            <span className="section-kicker">PROTOTYPE MEDIA</span>
            <h3>Take a closer look.</h3>
          </div>

          <video controls preload="metadata">
            <source src={demoVideo} type="video/mp4" />
            Your browser does not support video playback.
          </video>
        </div>

        <div className="spec-heading">
          <span className="section-kicker">TECHNICAL OVERVIEW</span>
          <h3>Designed with purpose.</h3>
          <p>
            Confirmed component categories are shown below. Exact technical
            specifications will be added when verified.
          </p>
        </div>

        <div className="spec-grid">
          <article className="spec-card">
            <span>01 / SENSING</span>
            <strong>Ultrasonic sensor</strong>
            <small>Model and range to be confirmed</small>
          </article>

          <article className="spec-card">
            <span>02 / WEIGHT</span>
            <strong>Load cell</strong>
            <small>Capacity to be confirmed</small>
          </article>

          <article className="spec-card">
            <span>03 / GAS</span>
            <strong>Gas sensor</strong>
            <small>Sensor model to be confirmed</small>
          </article>

          <article className="spec-card">
            <span>04 / CONTROL</span>
            <strong>Microcontroller</strong>
            <small>ESP32 — tentative, verify board</small>
          </article>

          <article className="spec-card">
            <span>05 / POWER</span>
            <strong>Battery / power unit</strong>
            <small>Configuration to be confirmed</small>
          </article>

          <article className="spec-card">
            <span>06 / CONNECTIVITY</span>
            <strong>Communication</strong>
            <small>Method to be confirmed</small>
          </article>
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact-section page-section" id="contact">
        <div className="contact-content">
          <span className="section-kicker">05 — LET'S BUILD A CLEANER FUTURE</span>
          <h2>
            Small changes.
            <br />
            <span>Smarter impact.</span>
          </h2>
          <p>
            SmartBin explores how technology can help create cleaner,
            more informed, and more sustainable waste-management practices.
          </p>

          <button
            className="primary-button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            Back to top ↑
          </button>
        </div>

        <div className="support-logos">
          <div>
            <span>PROJECT SUPPORT</span>
            <img src={epics} alt="EPICS logo" />
          </div>
          <div>
            <span>PROJECT ASSOCIATION</span>
            <img src={agsaimo} alt="Agsaimo logo" />
          </div>
        </div>

        <footer className="site-footer">
          <a className="brand-mark" href="#home">
            <span className="brand-icon">S</span>
            <span>SMART<span>BIN</span></span>
          </a>
          <p>Smart waste management. A cleaner tomorrow.</p>
          <span>© {new Date().getFullYear()} SMARTBIN</span>
        </footer>
      </section>

      {/* HARDWARE DETAIL POPUP */}
      {selectedHardware && (
        <div
          className="hardware-modal-backdrop"
          onClick={() => setSelectedHardware(null)}
        >
          <div
            className="hardware-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="hardware-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setSelectedHardware(null)}
              aria-label="Close details"
            >
              ✕
            </button>

            <span className="section-kicker">SMARTBIN COMPONENT</span>
            <h3 id="hardware-modal-title">{selectedHardware.name}</h3>
            <p>{selectedHardware.detail}</p>

            <div className="modal-purpose">
              <span>PURPOSE</span>
              <strong>{selectedHardware.purpose}</strong>
            </div>

            <button
              className="primary-button"
              onClick={() => setSelectedHardware(null)}
            >
              Close details
            </button>
          </div>
        </div>
      )}
    </main>
  );
}

export default Hero;
