// src/components/Footer.jsx
import "./Footer.scss";

export default function Footer() {
  return (
    <footer className="jt-footer" id="contact">
      <div className="jt-footer__inner">
        <div className="jt-footer__grid">
          <div className="jt-footer__col">
            <h4 className="jt-footer__head">Company</h4>
            <a className="jt-footer__link" href="#">
              About J-Tek
            </a>
            <a className="jt-footer__link" href="#">
              How it works
            </a>
            <a className="jt-footer__link" href="#">
              Careers
            </a>
          </div>

          <div className="jt-footer__col">
            <h4 className="jt-footer__head">Plans &amp; Services</h4>
            <a className="jt-footer__link" href="#">
              Plans
            </a>
            <a className="jt-footer__link" href="#">
              Compare Plans
            </a>
            <a className="jt-footer__link" href="#">
              Premium Support
            </a>
          </div>

          <div className="jt-footer__col">
            <h4 className="jt-footer__head">Support</h4>
            <a className="jt-footer__link" href="#">
              Help Center
            </a>
            <a className="jt-footer__link" href="#">
              Contact Support
            </a>
            <a className="jt-footer__link" href="#">
              Schedule
            </a>
          </div>

          <div className="jt-footer__col">
            <h4 className="jt-footer__head">Legal</h4>
            <a className="jt-footer__link" href="#">
              Terms of Service
            </a>
            <a className="jt-footer__link" href="#">
              Privacy Policy
            </a>
            <a className="jt-footer__link" href="#">
              Accessibility
            </a>
          </div>

          <div className="jt-footer__newsletter">
            <div className="jt-footer__icon" aria-hidden="true">
              ⌁
            </div>
            <h4 className="jt-footer__head">Sign Up to our Newsletter</h4>

            <form
              className="jt-footer__form"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                className="jt-input"
                type="email"
                placeholder="Enter Your Email"
              />
              <button className="jt-btn jt-btn--primary" type="submit">
                →
              </button>
            </form>

            <p className="jt-footer__fine">Placeholder Text here</p>
          </div>
        </div>

        <div className="jt-footer__bottom">
          © 2026 J-Tek. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
