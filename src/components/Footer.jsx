import "../styles/Footer.css";
import twitterIcon from "../assets/icons/twitter-icon.png";
import facebookIcon from "../assets/icons/facebook-icon.png";
import instagramIcon from "../assets/icons/insta-icon.png";
import githubIcon from "../assets/icons/github-icon.png";

export default function Footer() {
  return (
    <>
      <footer className="footer-section">
        <img className="icon-item" src={twitterIcon} alt="twitter-icon" />
        <img className="icon-item" src={facebookIcon} alt="facebook-icon" />
        <img className="icon-item" src={instagramIcon} alt="instagram-icon" />
        <img className="icon-item" src={githubIcon} alt="github-icon" />
      </footer>
    </>
  );
}
