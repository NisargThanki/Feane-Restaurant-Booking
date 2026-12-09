import React from 'react';

function Footer() {
  return (
    <footer className="footer_section myfooter">
      <div className="container">
        <div className="row">
          {/* Contact Us */}
          <div className="col-md-4 footer-col">
            <div className="footer_contact">
              <h4>Contact Us</h4>
              <div className="contact_link_box">
                <a href="/">
                  <i className="fa fa-map-marker" aria-hidden="true"></i>
                  <span>Location</span>
                </a>
                <a href="tel:+011234567890">
                  <i className="fa fa-phone" aria-hidden="true"></i>
                  <span>Call +01 1234567890</span>
                </a>
                <a href="mailto:demo@gmail.com">
                  <i className="fa fa-envelope" aria-hidden="true"></i>
                  <span>demo@gmail.com</span>
                </a>
              </div>
            </div>
          </div>

          {/* About Feane */}
          <div className="col-md-4 footer-col">
            <div className="footer_detail">
              <a href="/" className="footer-logo">
                Feane
              </a>
              <p>
                Necessary, making this the first true generator on the Internet. It uses a dictionary of over 200 Latin words, combined with...
              </p>
              <div className="footer_social">
                <a href="#" aria-label="Facebook">
                  <i className="fa fa-facebook" aria-hidden="true"></i>
                </a>
                <a href="#" aria-label="Twitter">
                  <i className="fa fa-twitter" aria-hidden="true"></i>
                </a>
                <a href="#" aria-label="LinkedIn">
                  <i className="fa fa-linkedin" aria-hidden="true"></i>
                </a>
                <a href="#" aria-label="Instagram">
                  <i className="fa fa-instagram" aria-hidden="true"></i>
                </a>
                <a href="#" aria-label="Pinterest">
                  <i className="fa fa-pinterest" aria-hidden="true"></i>
                </a>
              </div>
            </div>
          </div>

          {/* Opening Hours */}
          <div className="col-md-4 footer-col">
            <h4>Opening Hours</h4>
            <p>Everyday</p>
            <p>10:00 AM – 10:00 PM</p>
          </div>
        </div>

        {/* Footer bottom info */}
        <div className="footer-info">
          <p>
            &copy; <span id="displayYear"></span> All Rights Reserved By <a href="/">Feane</a><br />
            &copy; <span id="displayYear"></span> Distributed By <a href="/">Feane</a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
