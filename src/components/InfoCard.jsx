import { Link } from 'react-router-dom';

export default function InfoCard({ title, description, to, linkLabel }) {
  return (
    <article className="info-card">
      <h2>{title}</h2>
      <p>{description}</p>
      {to && <Link className="card-link" to={to}>{linkLabel}</Link>}
    </article>
  );
}
