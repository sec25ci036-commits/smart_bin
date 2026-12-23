import { useRef, useState } from "react";
import "./Hero.css";
import About from "./About";
import bin from "./bin.webp";
import epics from "./epics-logo.png";
import agsaimo from "./agsaimo.png";

const tabs = [["Home","home"],["Background","background"],["About & Product","about"],["Insights & Project Details","insights"],["Demo","demo"],["Contact","contact"]];
const features = ["Built-in camera","LED message display","Steel body on wheels"];

// Edit the pop-up wording here.
const popups = {
  "Built-in camera": { text: "The Smart Bin has a camera mounted on top.", link: "about" },
  "LED message display": { text: "An LED screen on the bin shows messages to the people using it.", link: "about" },
  "Steel body on wheels": { text: "A steel body with wheels, so the bin is easy to move.", link: "about" },
  "How it works": { text: "Smart Bin makes everyday disposal cleaner and smarter, with a camera, an LED message display and a steel body on wheels.", link: "about" },
  "Contact us": { text: "Want to know more about Smart Bin? Head to the contact section.", link: "contact" },
};

function Letters({ text, start }) {
  return <span className="line" aria-hidden="true">{text.split(" ").map((word, w, all) => {
    const before = all.slice(0, w).join("").length;
    return <span className="word" key={w}>{[...word].map((c, i) =>
      <span className="ch" key={i} style={{ "--i": start + before + i }}><b>{c}</b></span>)}</span>;
  })}</span>;
}

export default function Hero() {
  const ref = useRef(null);
  const dialog = useRef(null);
  const [popup, setPopup] = useState("Contact us");
  const open = (name) => { setPopup(name); dialog.current.showModal(); };
  const close = () => dialog.current.close();
  const ripple = (e) => {
    const button = e.target.closest("button");
    if (!button) return;
    const box = button.getBoundingClientRect();
    const dot = document.createElement("span");
    dot.className = "ripple";
    dot.style.left = `${e.clientX - box.left}px`;
    dot.style.top = `${e.clientY - box.top}px`;
    dot.onanimationend = () => dot.remove();
    button.appendChild(dot);
  };
  const move = (e) => {
    const s = ref.current.style;
    s.setProperty("--x", (e.clientX / window.innerWidth - 0.5).toFixed(3));
    s.setProperty("--y", (e.clientY / window.innerHeight - 0.5).toFixed(3));
  };
  const reset = () => { ref.current.style.setProperty("--x", 0); ref.current.style.setProperty("--y", 0); };
  return (
    <>
    <div className="hero" id="home" ref={ref} onPointerMove={move} onPointerLeave={reset} onPointerDown={ripple}>
      <div className="orbs" aria-hidden="true"><i /><i /><i /></div>
      <div className="sparks" aria-hidden="true">{Array.from({ length: 24 }, (_, i) =>
        <i key={i} style={{ left: `${(i * 41) % 100}%`, animationDelay: `${-i * 0.9}s`, animationDuration: `${9 + (i % 7)}s` }} />)}</div>
      <div className="funding"><span>Funded through</span><a href="https://epics.ieee.org/"><img src={epics} alt="EPICS in IEEE" /></a></div>
      <header className="nav">
        <a className="brand" href="#home">Smart Bin</a>
        <nav>{tabs.map(([t, id], i) => <a key={id} href={`#${id}`} style={{ "--i": i }}><span data-t={t}>{t}</span></a>)}</nav>
        <button type="button" className="btn" onClick={() => open("Contact us")}>Contact us</button>
      </header>
      <main>
        <h1 aria-label="Smart disposal. Green living.">
          <Letters text="Smart disposal." start={0} />
          <Letters text="Green living." start={14} />
        </h1>
        <div className="stage">
          <div className="scene">
            <div className="ring" /><div className="ring two" />
            <div className="float">
              <div className="tilt">
                {Array.from({ length: 30 }, (_, i) => 30 - i).map(z => <img key={z} className="depth" src={bin} alt="" style={{ "--z": z }} />)}
                <img className="face" src={bin} alt="Illustration of the Smart Bin with camera and LED display" />
              </div>
            </div>
          </div>
          <div className="intro">
            <p>Everyday disposal, made cleaner and smarter.</p>
            <button type="button" className="btn hot" onClick={() => open("How it works")}>See how it works</button>
          </div>
          <div className="side">
            <div className="support"><span>Supported by</span><img src={agsaimo} alt="Agsaimo" /></div>
          </div>
        </div>
        <ul className="features">{features.map((f, i) => <li key={f} style={{ "--i": i }}><button type="button" onClick={() => open(f)}>{f}</button></li>)}</ul>
      </main>
      <dialog ref={dialog} className="popup" aria-labelledby="popup-title" onClick={(e) => e.target === e.currentTarget && close()}>
        <div>
          <h2 id="popup-title">{popup}</h2>
          <p>{popups[popup].text}</p>
          <a href={`#${popups[popup].link}`} onClick={close}>Go to {popups[popup].link} section</a>
          <button type="button" className="btn" onClick={close}>Close</button>
        </div>
      </dialog>
    </div>
    <About />
    </>
  );
}