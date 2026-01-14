// src/components/navigation/NavBar.jsx
import { useState } from "react";
import NavItem from "./NavItem";
import "./NavBar.scss";

export default function NavBar() {
  const [openMore, setOpenMore] = useState(false);

  const nav = [
    { label: "Plans", href: "#" },
    { label: "Placeholder", href: "#" },
    { label: "Placeholder", href: "#" },
    { label: "Placeholder", href: "#" },
    { label: "Team", href: "#team" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="jt-nav">
      <div className="jt-nav__inner">
        <a className="jt-nav__brand" href="#">
          <span className="jt-nav__logo" aria-hidden="true" />
          <span className="jt-nav__name">J-Tek</span>
        </a>

        <nav className="jt-nav__links" aria-label="Primary">
          {nav.slice(0, 1).map((item) => (
            <NavItem key={item.label} {...item} />
          ))}

          {/* “More” dropdown like your placeholders */}
          <div className="jt-nav__dropdown">
            <button
              className="jt-nav__dropbtn"
              type="button"
              onClick={() => setOpenMore((v) => !v)}
              aria-expanded={openMore}
            >
              Placeholder <span className="jt-nav__chev">▾</span>
            </button>

            {openMore && (
              <div className="jt-nav__menu" role="menu">
                <a className="jt-nav__menuitem" href="#" role="menuitem">
                  Placeholder
                </a>
                <a className="jt-nav__menuitem" href="#" role="menuitem">
                  Placeholder
                </a>
                <a className="jt-nav__menuitem" href="#" role="menuitem">
                  Placeholder
                </a>
              </div>
            )}
          </div>

          {nav.slice(4).map((item) => (
            <NavItem key={item.label} {...item} />
          ))}
        </nav>

        <div className="jt-nav__actions">
          <button className="jt-btn jt-btn--ghost" type="button">
            Login
          </button>
          <button className="jt-btn jt-btn--primary" type="button">
            Sign Up
          </button>
        </div>
      </div>
    </header>
  );
}
