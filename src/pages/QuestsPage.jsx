import { useEffect, useState } from 'react';
import QuestCard from '../components/QuestCard';
import { getQuests } from '../api';

export default function QuestsPage() {
  const [quests, setQuests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [difficulty, setDifficulty] = useState('');

  useEffect(() => {
    async function loadQuests() {
      setLoading(true);
      setError('');

      try {
        const data = await getQuests({ search, status, difficulty });
        setQuests(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadQuests();
  }, [search, status, difficulty]);

  return (
    <section>
      <div className="filters card">
        <input
          type="text"
          placeholder="Rechercher une quête ou un client..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <select value={status} onChange={(event) => setStatus(event.target.value)}>
          <option value="">Tous les statuts</option>
          <option value="OPEN">OPEN</option>
          <option value="IN_PROGRESS">IN_PROGRESS</option>
          <option value="COMPLETED">COMPLETED</option>
        </select>

        <select value={difficulty} onChange={(event) => setDifficulty(event.target.value)}>
          <option value="">Toutes les difficultés</option>
          <option value="EASY">EASY</option>
          <option value="NORMAL">NORMAL</option>
          <option value="HARD">HARD</option>
          <option value="LEGENDARY">LEGENDARY</option>
        </select>
      </div>

      {loading && <p>Chargement des quêtes...</p>}
      {error && <p className="error-box">Impossible de charger les quêtes : {error}</p>}

      {!loading && !error && quests.length === 0 && (
        <p className="card">Aucune quête ne correspond aux filtres actuels.</p>
      )}

      <div className="quest-grid">
        {quests.map((quest) => (
          <QuestCard key={quest.id} quest={quest} />
        ))}
      </div>
    </section>
  );
}
