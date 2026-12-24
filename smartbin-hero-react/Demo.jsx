import "./About.css";
import video from "./smartbin.mp4";

export default function Demo() {
  return (
    <section className="about">
      <div className="about-wrap">
        <h2>Demo</h2>
        <div>
          <p className="about-lead">A concept animation of how Smart Bin is meant to be used.</p>
          <video src={video} controls playsInline style={{ width: "100%", borderRadius: "16px" }} />
        </div>
      </div>
    </section>
  );
}
