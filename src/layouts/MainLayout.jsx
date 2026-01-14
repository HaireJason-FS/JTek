// src/layouts/MainLayout.jsx
import NavBar from "../components/navigation/NavBar";
import Footer from "../components/Footer";

export default function MainLayout({ children }) {
  return (
    <div className="app">
      <NavBar />
      <main className="app__main">{children}</main>
      <Footer />
    </div>
  );
}
