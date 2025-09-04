const Footer = () => {
  return (
    <div id="contact" className="container_footer">
      <h1 className="footer_title">SUNNYSIDE</h1>

      <ul className="footer_options">
        <li className="footer_option">
          <a href="#about">About</a>
        </li>
        <li className="footer_option">
          <a href="#services">Services</a>
        </li>
        <li className="footer_option">
          <a href="#projects">Projects</a>
        </li>
      </ul>

      <div className="flex items-center gap-5">
        <img src="images/icon-facebook.svg" alt="facebook" />
        <img src="images/icon-instagram.svg" alt="instagram" />
        <img src="images/icon-twitter.svg" alt="twitter" />
        <img src="images/icon-pinterest.svg" alt="pinterest" />
      </div>
    </div>
  );
};

export default Footer;
