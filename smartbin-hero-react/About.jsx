import "./About.css";

export default function About() {
  return (
    <section id="about" className="about">
      <div className="about-wrap">
        <h2>About Agsaimo</h2>
        <div>
          <p className="about-lead">
            Agsaimo Organic Solutions Private Limited is a clean-tech startup based in Kanchipuram.
          </p>
          <p>
            The company produces eco-friendly products from waste, with research and
            innovation at the centre of its work. It was founded by Balasundaram Indirani
            and Balasundaram Thanuja.
          </p>
          <dl>
            <div><dt>Founded</dt><dd>2024</dd></div>
            <div><dt>Headquarters</dt><dd>Kanchipuram</dd></div>
            <div><dt>Focus</dt><dd>Eco-friendly products</dd></div>
          </dl>
        </div>
      </div>
    </section>
  );
}