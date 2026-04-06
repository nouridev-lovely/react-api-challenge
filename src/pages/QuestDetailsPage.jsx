import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { deleteQuest, getQuestById, updateQuestStatus } from '../api';

export default function QuestDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quest, setQuest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionMessage, setActionMessage] = useState('');

  useEffect(() => {
    async function loadQuest() {
      try {
        const data = await getQuestById(id);
        setQuest(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadQuest();
  }, [id]);

  async function handleStatusChange(nextStatus) {
    try {
      const updatedQuest = await updateQuestStatus(id, nextStatus);
      setQuest(updatedQuest);
      setActionMessage(`Statut mis à jour : ${updatedQuest.status}`);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete() {
    const confirmed = window.confirm('Voulez-vous vraiment supprimer cette quête ?');

    if (!confirmed) {
      return;
    }

    try {
      await deleteQuest(id);
      navigate('/quests');
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) {
    return <p>Chargement des détails...</p>;
  }

  if (error && !quest) {
    return <p className="error-box">Impossible de charger la quête : {error}</p>;
  }

  return (
    <section>
      {error && <p className="error-box">Erreur : {error}</p>}
      {actionMessage && <p className="success-box">{actionMessage}</p>}

      {quest && (
        <article className="card details-card">
          <div className="details-header">
            <div>
              <p className="eyebrow">Quête #{quest.id}</p>
              <h2>{quest.title}</h2>
            </div>
            <div className="details-badges">
              <span className={`badge badge-${String(quest.status).toLowerCase()}`}>{quest.status}</span>
              <span className={`badge badge-${String(quest.difficulty).toLowerCase()}`}>{quest.difficulty}</span>
              {quest.urgent && <span className="badge badge-urgent">URGENT</span>}
            </div>
          </div>

          <div className="details-grid">
            <p><strong>Client :</strong> {quest.clientName}</p>
            <p><strong>Ville :</strong> {quest.city}</p>
            <p><strong>Récompense :</strong> {quest.reward} pièces</p>
          </div>

          <p className="details-description">{quest.description}</p>

          <div className="actions-row">
            <button className="primary-btn" onClick={() => handleStatusChange('IN_PROGRESS')}>
              Passer en cours
            </button>
            <button className="primary-btn secondary" onClick={() => handleStatusChange('COMPLETED')}>
              Marquer comme terminée
            </button>
            <button className="danger-btn" onClick={handleDelete}>
              Supprimer
            </button>
          </div>
        </article>
      )}
    </section>
  );
}
