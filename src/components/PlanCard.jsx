// src/components/PlanCard.jsx
import "./PlanCard.scss";

export default function PlanCard({ title, body, badge }) {
  return (
    <article className="jt-card">
      {badge && <div className="jt-card__badge">{badge}</div>}

      <h3 className="jt-card__title">{title}</h3>
      <p className="jt-card__body">{body}</p>

      <button className="jt-btn jt-btn--primary jt-card__btn" type="button">
        View Package
      </button>
    </article>
  );
}
