import "./About.css";
import bin from "./bin.webp";

export function Background() {
  return (
    <section className="about">
      <div className="about-wrap">
        <h2>Background</h2>
        <div>
          <p className="about-lead">
            Waste is often seen only as something to throw away, yet much of it
            can become a useful resource.
          </p>
          <p>
            Agsaimo Organic Solutions, founded in 2024 in Kanchipuram, works on
            this idea, transforming waste into valuable resources through
            continuous research and innovation.
          </p>
        </div>
      </div>
    </section>
  );
}

export function Product() {
  return (
    <section className="about">
      <div className="about-wrap">
        <h2>Smart Bin</h2>
        <div>
          <img src={bin} alt="Illustration of the Smart Bin" style={{ maxWidth: "260px", width: "100%" }} />
          <p className="about-lead">
            Smart Bin is designed to make everyday disposal cleaner and smarter.
          </p>
          <dl>
            <div><dt>Built-in camera</dt><dd>Mounted on top of the bin.</dd></div>
            <div><dt>LED message display</dt><dd>Shows messages to the people using the bin.</dd></div>
            <div><dt>Steel body on wheels</dt><dd>Makes the bin easy to move.</dd></div>
          </dl>
        </div>
      </div>
    </section>
  );
}