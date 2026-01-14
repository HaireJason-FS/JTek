// src/components/navigation/NavItem.jsx
export default function NavItem({ label, href = "#" }) {
  return (
    <a className="jt-nav__link" href={href}>
      {label}
    </a>
  );
}
