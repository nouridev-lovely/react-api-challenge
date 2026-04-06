import { useEffect, useState } from 'react';
import StatCard from '../components/StatCard';
import { getQuestStats } from '../api';

export default function DashboardPage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadStats() {
      try {
        const data = await getQuestStats();
        setStats(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadStats();
  }, []);

  return (
    <section>
      <div className="hero card">
        <div>
          <p className="eyebrow">Mission professeur</p>
          <h2>Votre frontend est prêt. Le backend a disparu.</h2>
          <p>
            Les élèves doivent créer une API Spring Boot capable de faire fonctionner
            toute l'application.
          </p>
        </div>
      </div>

      {loading && <p>Chargement des statistiques...</p>}
      {error && <p className="error-box">Impossible de charger les statistiques : {error}</p>}

      {stats && (
        <div className="stats-grid">
          <StatCard label="Total" value={stats.total} />
          <StatCard label="Ouvertes" value={stats.open} />
          <StatCard label="En cours" value={stats.inProgress} />
          <StatCard label="Terminées" value={stats.completed} />
          <StatCard label="Urgentes" value={stats.urgent} />
        </div>
      )}
    </section>
  );
}
