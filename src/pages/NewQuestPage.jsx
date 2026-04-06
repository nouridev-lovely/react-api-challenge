import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import QuestForm from '../components/QuestForm';
import { createQuest } from '../api';

export default function NewQuestPage() {
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  async function handleCreateQuest(newQuest) {
    setSubmitting(true);
    setError('');
    setSuccess('');

    try {
      const createdQuest = await createQuest(newQuest);
      setSuccess(`Quête créée avec succès : ${createdQuest.title}`);
      setTimeout(() => {
        navigate('/quests');
      }, 800);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section>
      <div className="page-heading">
        <h2>Créer une nouvelle quête</h2>
        <p>Le frontend envoie une requête POST. À vos élèves de prévoir le backend adapté.</p>
      </div>

      {error && <p className="error-box">Erreur : {error}</p>}
      {success && <p className="success-box">{success}</p>}

      <QuestForm onSubmit={handleCreateQuest} submitting={submitting} />
    </section>
  );
}
