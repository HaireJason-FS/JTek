// src/pages/Home.jsx
import PlanCard from "../components/PlanCard";

export default function Home() {
  return (
    <div className="jt-home">
      <section className="jt-hero">
        <h1 className="jt-hero__title">TECH HELP - SIMPLIFIED</h1>
        <p className="jt-hero__sub">
          Providing monthly support for individuals and businesses—get 1-on-1 help,
          on demand, from real tech professionals.
        </p>

        <div className="jt-hero__actions">
          <button className="jt-btn jt-btn--primary" type="button">
            Get started →
          </button>
          <button className="jt-btn jt-btn--soft" type="button">
            Our Packages
          </button>
        </div>
      </section>

      <section className="jt-plans" aria-label="Plans">
        <div className="jt-plans__grid">
          <PlanCard
            title="Basic"
            body="Designed for individuals who are comfortable with technology but want a clearer understanding how their devices and systems work. Basic provides guidance and insight to help users build confidence and solve everyday tech challenges more efficiently."
          />
          <PlanCard
            title="Plus"
            badge="Most Popular"
            body="Ideal for users who understand technology but want direct access to a professional for added support and optimization. Plus offers hands-on assistance when you need that extra layer of expertise to keep things running smoothly."
          />
          <PlanCard
            title="Premium"
            body="Our most comprehensive offering. Premium includes priority access to 1-on-1 technical support, with the flexibility of in-person assistance when needed. This plan is for those who want complete peace of mind and on-demand expert help."
          />
        </div>

        <div className="jt-plans__ctaRow">
          <button className="jt-btn jt-btn--primary" type="button">
            Meet The Team!
          </button>
          <button className="jt-btn jt-btn--primary" type="button">
            Schedule Your Appointment
          </button>
        </div>
      </section>
    </div>
  );
}
