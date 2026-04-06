import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="card">
      <h2>Page introuvable</h2>
      <p>Le portail de la guilde ne trouve pas cette page.</p>
      <Link to="/">Retour au dashboard</Link>
    </section>
  );
}
