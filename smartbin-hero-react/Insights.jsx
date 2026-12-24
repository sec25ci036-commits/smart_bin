import "./About.css";

export default function Insights() {
  return (
    <section id="insights" className="about">
      <div className="about-wrap">
        <h2>Project Insights</h2>
        <div>
          <p className="about-lead">
            Smart Bin is designed to make everyday disposal cleaner and smarter.
          </p>
          <p>
            The bin has a camera, an LED message display and a steel body on wheels.
            The next step is to guide each person from scanning their ID to a
            thank-you message after disposal.
          </p>
          <dl>
            <div><dt>Planned process</dt><dd>Scan ID, show the item, drop it in</dd></div>
            <div><dt>Planned additions</dt><dd>Fill-level alerts, sorting help, touch-free lid</dd></div>
            <div><dt>Privacy</dt><dd>Tell users what is collected and store only what is needed</dd></div>
          </dl>
        </div>
      </div>
    </section>
  );
}
