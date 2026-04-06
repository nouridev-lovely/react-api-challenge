import { Link } from 'react-router-dom';

export default function QuestCard({ quest }) {
  return (
    <article className="card quest-card">
      <div className="quest-card-header">
        <div>
          <span className={`badge badge-${String(quest.status).toLowerCase()}`}>
            {quest.status}
          </span>
          <span className={`badge badge-${String(quest.difficulty).toLowerCase()}`}>
            {quest.difficulty}
          </span>
        </div>
        <p className="reward">{quest.reward} pièces</p>
      </div>

      <h3>{quest.title}</h3>
      <p className="muted">Client : {quest.clientName}</p>
      <p>{quest.description}</p>

      <div className="quest-card-footer">
        <span>{quest.city}</span>
        <Link to={`/quests/${quest.id}`}>Voir les détails</Link>
      </div>
    </article>
  );
}
