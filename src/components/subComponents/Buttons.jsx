import "../../styles/Buttons.css";
import mailIcon from "../../assets/icons/mail-icon.png";
import linkedInIcon from "../../assets/icons/vector.png";
export default function Buttons() {
  return (
    <>
      <section className="btn-section">
        <button id="mail-btn">
          {" "}
          <img src={mailIcon} id="mail-icon" />
          Email
        </button>
        <button id="linkedIn-btn">
          <img src={linkedInIcon} id="linkedIn-icon" />
          LinkedIn
        </button>
      </section>
    </>
  );
}
