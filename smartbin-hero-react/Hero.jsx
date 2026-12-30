
import { useEffect, useState } from "react";
import "./Hero.css";

import bin from "./bin.webp";
import epics from "./epics-logo.png";
import agsaimo from "./agsaimo.png";
import demoVideo from "./smartbin.mp4";

const API_BASE_URL = "http://localhost:5000/api";

const tabs = [
  ["Home", "home"],
  ["Background", "background"],
  ["Insights", "insights"],
  ["Demo", "demo"],
  ["Contact", "contact"],
];

function Hero() {
  const [activeTab, setActiveTab] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [fillLevel, setFillLevel] = useState(35);

  // Database states
  const [bins, setBins] = useState([]);
  const [readings, setReadings] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [databaseLoading, setDatabaseLoading] = useState(true);
  const [databaseError, setDatabaseError] = useState("");
  const [lastUpdated, setLastUpdated] = useState(null);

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

  // Navigation observer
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

  // Fetch database information
  const fetchDatabaseData = async () => {
    try {
      setDatabaseLoading(true);
      setDatabaseError("");

      const [binsResponse, readingsResponse, alertsResponse] =
        await Promise.all([
          fetch(`${API_BASE_URL}/bins`),
          fetch(`${API_BASE_URL}/sensor-readings`),
          fetch(`${API_BASE_URL}/alerts`),
        ]);

      if (
        !binsResponse.ok ||
        !readingsResponse.ok ||
        !alertsResponse.ok
      ) {
        throw new Error("Unable to retrieve database information.");
      }

      const binsData = await binsResponse.json();
      const readingsData = await readingsResponse.json();
      const alertsData = await alertsResponse.json();

      if (
        binsData.success === false ||
        readingsData.success === false ||
        alertsData.success === false
      ) {
        throw new Error("The backend returned a database error.");
      }

      setBins(binsData.bins || []);
      setReadings(readingsData.readings || []);
      setAlerts(alertsData.alerts || []);
      setLastUpdated(new Date());
    } catch (error) {
      console.error("Database error:", error);
      setDatabaseError(
        error.message || "Could not connect to the database."
      );
    } finally {
      setDatabaseLoading(false);
    }
  };

  // Initial fetch and automatic updates every 10 seconds
  useEffect(() => {
    fetchDatabaseData();

    const interval = setInterval(() => {
      fetchDatabaseData();
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  // Navigation function
  const goToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    setMenuOpen(false);
  };

  // Dashboard styles
  const dashboardCardStyle = {
    background: "#ffffff",
    border: "1px solid #e7ece8",
    borderRadius: "16px",
    padding: "20px",
    boxShadow: "0 5px 20px rgba(25, 60, 40, 0.04)",
  };

  const tableStyle = {
    width: "100%",
    borderCollapse: "collapse",
    minWidth: "520px",
    fontSize: "13px",
  };

  const headerCellStyle = {
    padding: "13px 12px",
    textAlign: "left",
    color: "#718078",
    fontSize: "11px",
    letterSpacing: "0.7px",
    borderBottom: "1px solid #e9eeea",
    whiteSpace: "nowrap",
  };

  const bodyCellStyle = {
    padding: "14px 12px",
    color: "#35443b",
    borderBottom: "1px solid #edf1ee",
    whiteSpace: "nowrap",
  };

  const getStatusStyle = (value) => {
    const normalized = String(value || "").toLowerCase();

    if (normalized === "active" || normalized === "normal") {
      return {
        background: "#e8f7ee",
        color: "#16834b",
      };
    }

    if (
      normalized === "maintenance" ||
      normalized === "inactive"
    ) {
      return {
        background: "#fff0e5",
        color: "#c16a25",
      };
    }

    return {
      background: "#f1f3f2",
      color: "#66736b",
    };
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
          <span>
            SMART<span>BIN</span>
          </span>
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
              className={
                activeTab === id ? "nav-link active" : "nav-link"
              }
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
              onClick={() => goToSection("insights")}
            >
              Explore Project <span>↗</span>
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
      <section
        className="background-section page-section"
        id="background"
      >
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
            <p>
              Bins may need to be checked manually to identify their status.
            </p>
          </article>

          <article className="problem-card">
            <span>02</span>
            <h3>Overflow concerns</h3>
            <p>
              Late identification can result in overflowing waste bins.
            </p>
          </article>

          <article className="problem-card">
            <span>03</span>
            <h3>Limited awareness</h3>
            <p>
              Without monitoring, waste conditions can be difficult to track.
            </p>
          </article>
        </div>
      </section>

      {/* INSIGHTS */}
      <section
        className="insights-section page-section"
        id="insights"
      >
        <div className="section-heading">
          <span className="section-kicker">02 — PROJECT INSIGHTS</span>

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
            The SmartBin database dashboard displays records stored
            in Neon PostgreSQL. These are demonstration records,
            not verified live hardware sensor readings.
          </p>
        </div>

        {/* DATABASE DASHBOARD */}
        <div
          style={{
            marginTop: "55px",
            padding: "clamp(18px, 4vw, 35px)",
            background: "#f4f8f4",
            border: "1px solid #e2ebe3",
            borderRadius: "22px",
            color: "#25382d",
          }}
        >
          {/* Dashboard heading */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "15px",
              marginBottom: "25px",
            }}
          >
            <div>
              <span
                style={{
                  fontSize: "11px",
                  letterSpacing: "1.5px",
                  color: "#718078",
                  fontWeight: "700",
                }}
              >
                SMARTBIN / DATABASE
              </span>

              <h3
                style={{
                  fontSize: "clamp(23px, 3vw, 32px)",
                  margin: "8px 0",
                  color: "#263c2e",
                }}
              >
                Monitoring Dashboard
              </h3>

              <p
                style={{
                  margin: 0,
                  color: "#718078",
                  fontSize: "13px",
                }}
              >
                Database records retrieved from Neon PostgreSQL
              </p>
            </div>

            <button
              onClick={fetchDatabaseData}
              disabled={databaseLoading}
              style={{
                border: "none",
                borderRadius: "10px",
                padding: "12px 18px",
                background: databaseLoading ? "#aab8ad" : "#315d43",
                color: "#ffffff",
                fontWeight: "600",
                cursor: databaseLoading ? "wait" : "pointer",
              }}
            >
              {databaseLoading ? "Refreshing..." : "↻ Refresh Data"}
            </button>
          </div>

          {/* Connection status */}
          <div
            style={{
              ...dashboardCardStyle,
              display: "flex",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "12px",
              marginBottom: "20px",
            }}
          >
            <span
              style={{
                width: "11px",
                height: "11px",
                borderRadius: "50%",
                background: databaseLoading
                  ? "#e4a43a"
                  : databaseError
                  ? "#e05252"
                  : "#25a66a",
              }}
            />

            <strong style={{ fontSize: "13px" }}>
              {databaseLoading
                ? "CONNECTING TO DATABASE"
                : databaseError
                ? "CONNECTION ERROR"
                : "DATABASE CONNECTED"}
            </strong>

            <span
              style={{
                marginLeft: "auto",
                color: "#849087",
                fontSize: "12px",
              }}
            >
              {lastUpdated
                ? `Updated: ${lastUpdated.toLocaleTimeString()}`
                : "Waiting for database"}
            </span>
          </div>

          {/* Error message */}
          {databaseError && (
            <div
              style={{
                padding: "16px",
                marginBottom: "20px",
                borderRadius: "12px",
                background: "#fff0ef",
                color: "#b83e38",
                fontSize: "13px",
              }}
            >
              <strong>Database connection failed.</strong>

              <p style={{ marginBottom: 0 }}>
                {databaseError} Make sure your backend server is running
                on port 5000.
              </p>
            </div>
          )}

          {/* Loading message */}
          {databaseLoading && (
            <div
              style={{
                ...dashboardCardStyle,
                padding: "30px",
                textAlign: "center",
                marginBottom: "20px",
              }}
            >
              Loading database information...
            </div>
          )}

          {/* Dashboard data */}
          {!databaseLoading && !databaseError && (
            <>
              {/* SUMMARY CARDS */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns:
                    "repeat(auto-fit, minmax(150px, 1fr))",
                  gap: "15px",
                  marginBottom: "25px",
                }}
              >
                <div style={dashboardCardStyle}>
                  <span style={{ color: "#7a897f", fontSize: "12px" }}>
                    TOTAL BINS
                  </span>

                  <h2 style={{ fontSize: "30px", margin: "10px 0 4px" }}>
                    {bins.length}
                  </h2>

                  <span style={{ color: "#718078", fontSize: "12px" }}>
                    Registered bins
                  </span>
                </div>

                <div style={dashboardCardStyle}>
                  <span style={{ color: "#7a897f", fontSize: "12px" }}>
                    SENSOR RECORDS
                  </span>

                  <h2 style={{ fontSize: "30px", margin: "10px 0 4px" }}>
                    {readings.length}
                  </h2>

                  <span style={{ color: "#718078", fontSize: "12px" }}>
                    Stored readings
                  </span>
                </div>

                <div style={dashboardCardStyle}>
                  <span style={{ color: "#7a897f", fontSize: "12px" }}>
                    TOTAL ALERTS
                  </span>

                  <h2 style={{ fontSize: "30px", margin: "10px 0 4px" }}>
                    {alerts.length}
                  </h2>

                  <span style={{ color: "#718078", fontSize: "12px" }}>
                    Stored alerts
                  </span>
                </div>
              </div>

              {/* REGISTERED BINS */}
              <div
                style={{
                  ...dashboardCardStyle,
                  marginBottom: "20px",
                }}
              >
                <div style={{ marginBottom: "18px" }}>
                  <h3 style={{ margin: "0 0 5px", fontSize: "18px" }}>
                    Registered Bins
                  </h3>

                  <p
                    style={{
                      margin: 0,
                      color: "#839087",
                      fontSize: "12px",
                    }}
                  >
                    Bin information stored in the database
                  </p>
                </div>

                <div style={{ overflowX: "auto" }}>
                  <table style={tableStyle}>
                    <thead>
                      <tr>
                        <th style={headerCellStyle}>BIN NAME</th>
                        <th style={headerCellStyle}>LOCATION</th>
                        <th style={headerCellStyle}>STATUS</th>
                      </tr>
                    </thead>

                    <tbody>
                      {bins.length === 0 ? (
                        <tr>
                          <td colSpan="3" style={bodyCellStyle}>
                            No bins found.
                          </td>
                        </tr>
                      ) : (
                        bins.map((item) => (
                          <tr key={item.bin_id}>
                            <td style={bodyCellStyle}>
                              <strong>{item.bin_name}</strong>
                            </td>

                            <td style={bodyCellStyle}>
                              {item.location || "—"}
                            </td>

                            <td style={bodyCellStyle}>
                              <span
                                style={{
                                  ...getStatusStyle(item.status),
                                  padding: "5px 10px",
                                  borderRadius: "20px",
                                  fontSize: "11px",
                                  fontWeight: "700",
                                }}
                              >
                                {item.status || "Unknown"}
                              </span>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* FILL LEVEL ANALYTICS */}
              <div
                style={{
                  ...dashboardCardStyle,
                  marginBottom: "20px",
                }}
              >
                <div style={{ marginBottom: "20px" }}>
                  <h3 style={{ margin: "0 0 5px", fontSize: "18px" }}>
                    Fill Level Analytics
                  </h3>

                  <p
                    style={{
                      margin: 0,
                      color: "#839087",
                      fontSize: "12px",
                    }}
                  >
                    Comparison of stored demonstration readings
                  </p>
                </div>

                {readings.length === 0 ? (
                  <p>No readings available.</p>
                ) : (
                  <div style={{ display: "grid", gap: "18px" }}>
                    {readings.map((item, index) => {
                      const level = Math.max(
                        0,
                        Math.min(100, Number(item.fill_level) || 0)
                      );

                      const barColor =
                        level >= 80
                          ? "#e66b63"
                          : level >= 50
                          ? "#e9ae52"
                          : "#55ad7b";

                      return (
                        <div key={item.reading_id || index}>
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              gap: "10px",
                              marginBottom: "8px",
                              fontSize: "13px",
                            }}
                          >
                            <strong>
                              {item.bin_name || `Bin ${item.bin_id}`}
                            </strong>

                            <strong>{level}%</strong>
                          </div>

                          <div
                            style={{
                              height: "12px",
                              background: "#edf1ed",
                              borderRadius: "20px",
                              overflow: "hidden",
                            }}
                          >
                            <div
                              style={{
                                width: `${level}%`,
                                height: "100%",
                                background: barColor,
                                borderRadius: "20px",
                                transition: "width 0.5s ease",
                              }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "16px",
                    marginTop: "22px",
                    fontSize: "11px",
                    color: "#718078",
                  }}
                >
                  <span>🟢 Normal: Below 50%</span>
                  <span>🟠 Warning: 50–79%</span>
                  <span>🔴 High: 80% and above</span>
                </div>
              </div>

              {/* SENSOR READINGS TABLE */}
              <div
                style={{
                  ...dashboardCardStyle,
                  marginBottom: "20px",
                }}
              >
                <div style={{ marginBottom: "18px" }}>
                  <h3 style={{ margin: "0 0 5px", fontSize: "18px" }}>
                    Sensor Readings
                  </h3>

                  <p
                    style={{
                      margin: 0,
                      color: "#839087",
                      fontSize: "12px",
                    }}
                  >
                    Demonstration readings stored in Neon PostgreSQL
                  </p>
                </div>

                <div style={{ overflowX: "auto" }}>
                  <table style={tableStyle}>
                    <thead>
                      <tr>
                        <th style={headerCellStyle}>BIN</th>
                        <th style={headerCellStyle}>FILL LEVEL</th>
                        <th style={headerCellStyle}>WEIGHT</th>
                        <th style={headerCellStyle}>GAS LEVEL</th>
                      </tr>
                    </thead>

                    <tbody>
                      {readings.length === 0 ? (
                        <tr>
                          <td colSpan="4" style={bodyCellStyle}>
                            No sensor readings found.
                          </td>
                        </tr>
                      ) : (
                        readings.map((item, index) => (
                          <tr key={item.reading_id || index}>
                            <td style={bodyCellStyle}>
                              <strong>
                                {item.bin_name || `Bin ${item.bin_id}`}
                              </strong>
                            </td>

                            <td style={bodyCellStyle}>
                              {item.fill_level ?? "—"}%
                            </td>

                            <td style={bodyCellStyle}>
                              {item.weight ?? "—"}
                            </td>

                            <td style={bodyCellStyle}>
                              {item.gas_level ?? "—"}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* ALERTS */}
              <div style={dashboardCardStyle}>
                <div style={{ marginBottom: "18px" }}>
                  <h3 style={{ margin: "0 0 5px", fontSize: "18px" }}>
                    Recent Alerts
                  </h3>

                  <p
                    style={{
                      margin: 0,
                      color: "#839087",
                      fontSize: "12px",
                    }}
                  >
                    Alerts recorded in the database
                  </p>
                </div>

                {alerts.length === 0 ? (
                  <p style={{ color: "#839087", fontSize: "13px" }}>
                    No alerts recorded.
                  </p>
                ) : (
                  <div style={{ display: "grid", gap: "12px" }}>
                    {alerts.map((alert, index) => (
                      <div
                        key={alert.alert_id || index}
                        style={{
                          padding: "15px",
                          border: "1px solid #edf0ed",
                          borderRadius: "12px",
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          flexWrap: "wrap",
                          gap: "12px",
                        }}
                      >
                        <div>
                          <strong style={{ fontSize: "14px" }}>
                            {alert.alert_type || "Alert"}
                          </strong>

                          <p
                            style={{
                              margin: "5px 0",
                              color: "#718078",
                              fontSize: "12px",
                            }}
                          >
                            {alert.message}
                          </p>

                          <span
                            style={{
                              color: "#89948d",
                              fontSize: "11px",
                            }}
                          >
                            {alert.bin_name || `Bin ${alert.bin_id}`}
                          </span>
                        </div>

                        <span
                          style={{
                            padding: "6px 11px",
                            borderRadius: "20px",
                            background:
                              String(alert.severity).toLowerCase() === "high"
                                ? "#fff0ef"
                                : "#fff5e6",
                            color:
                              String(alert.severity).toLowerCase() === "high"
                                ? "#d34a42"
                                : "#b77925",
                            fontSize: "11px",
                            fontWeight: "700",
                          }}
                        >
                          {alert.severity || "Medium"}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}

          <p
            style={{
              margin: "20px 0 0",
              color: "#829087",
              fontSize: "11px",
              lineHeight: "1.6",
            }}
          >
            Note: Dashboard values are database demonstration records.
            They do not represent verified measurements from physical
            SmartBin hardware.
          </p>
        </div>
      </section>

      {/* DEMO */}
      <section className="demo-section page-section" id="demo">
        <div className="section-heading">
          <span className="section-kicker">03 — INTERACTIVE DEMO</span>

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

              <strong style={{ color: statusColor }}>
                {status}
              </strong>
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
              onChange={(event) =>
                setFillLevel(Number(event.target.value))
              }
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
              <span className="response-label">
                SYSTEM RESPONSE PREVIEW
              </span>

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
                  {status === "FULL"
                    ? "LOCK PREVIEW"
                    : "UNLOCK PREVIEW"}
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
      </section>

      {/* CONTACT */}
      <section
        className="contact-section page-section"
        id="contact"
      >
        <div className="contact-content">
          <span className="section-kicker">
            04 — LET'S BUILD A CLEANER FUTURE
          </span>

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
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: "smooth",
              })
            }
          >
            Back to top ↑
          </button>
        </div>
<div className="support-logos admin-support-layout">
  <div>
    <span>PROJECT SUPPORT</span>
    <img src={epics} alt="EPICS in IEEE logo" />
  </div>

  <div>
    <span>PROJECT ASSOCIATION</span>
    <img
  src={agsaimo}
  alt="Agsaimo logo"
  style={{
    display: "block",
    width: "160px",
    height: "55px",
    objectFit: "contain",
    background: "transparent",
  }}
/>
  </div>

  <div className="admin-contact">
    <span>ADMIN CONTACT</span>

    <h3>Lokeshwari E</h3>

    <a href="mailto:elokeshwari903@gmail.com">
      ✉ elokeshwari903@gmail.com
    </a>

    <a href="tel:+917845980671">
      ☎ +91 7845980671
    </a>
  </div>
</div>
        <footer className="site-footer">
          <a className="brand-mark" href="#home">
            <span className="brand-icon">S</span>
            <span>
              SMART<span>BIN</span>
            </span>
          </a>

          <p>Smart waste management. A cleaner tomorrow.</p>

          <span>© {new Date().getFullYear()} SMARTBIN</span>
        </footer>
      </section>
    </main>
  );
}

export default Hero;
