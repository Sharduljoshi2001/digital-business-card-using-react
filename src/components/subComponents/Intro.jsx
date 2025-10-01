import "../../styles/Intro.css";
export default function Intro() {
  return (
    <>
      <section className="intro-section">
        <div id="about-me-div">
          <h2 id="about-me-div-heading">About</h2>
          <p>
            I am a frontend developer with a particular interest in making
            things simple and automating daily tasks. I try to keep up with
            security and best practices, and am always looking for new things to
            learn.
          </p>
        </div>
        <div id="interest-div">
          <h2 id="interest-div-heading">Interests</h2>
          <p>
            Passionate about clean code and user experience. Enjoys exploring
            new technologies, reading tech blogs, and contributing to
            open-source projects. Coffee addict and weekend hiker.
          </p>
        </div>
      </section>
    </>
  );
}
