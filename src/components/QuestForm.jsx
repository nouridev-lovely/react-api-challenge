import { useState } from 'react';

const initialState = {
  title: '',
  clientName: '',
  city: '',
  reward: '',
  difficulty: 'NORMAL',
  status: 'OPEN',
  urgent: false,
  description: ''
};

export default function QuestForm({ onSubmit, submitting }) {
  const [formData, setFormData] = useState(initialState);

  function handleChange(event) {
    const { name, value, type, checked } = event.target;

    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();

    await onSubmit({
      ...formData,
      reward: Number(formData.reward)
    });

    setFormData(initialState);
  }

  return (
    <form className="card form-grid" onSubmit={handleSubmit}>
      <label>
        Titre
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          required
        />
      </label>

      <label>
        Client
        <input
          type="text"
          name="clientName"
          value={formData.clientName}
          onChange={handleChange}
          required
        />
      </label>

      <label>
        Ville
        <input
          type="text"
          name="city"
          value={formData.city}
          onChange={handleChange}
          required
        />
      </label>

      <label>
        Récompense
        <input
          type="number"
          name="reward"
          value={formData.reward}
          onChange={handleChange}
          required
          min="0"
        />
      </label>

      <label>
        Difficulté
        <select name="difficulty" value={formData.difficulty} onChange={handleChange}>
          <option value="EASY">EASY</option>
          <option value="NORMAL">NORMAL</option>
          <option value="HARD">HARD</option>
          <option value="LEGENDARY">LEGENDARY</option>
        </select>
      </label>

      <label>
        Statut initial
        <select name="status" value={formData.status} onChange={handleChange}>
          <option value="OPEN">OPEN</option>
          <option value="IN_PROGRESS">IN_PROGRESS</option>
          <option value="COMPLETED">COMPLETED</option>
        </select>
      </label>

      <label className="checkbox-row">
        <input
          type="checkbox"
          name="urgent"
          checked={formData.urgent}
          onChange={handleChange}
        />
        Mission urgente
      </label>

      <label className="full-width">
        Description
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows="5"
          required
        />
      </label>

      <button type="submit" className="primary-btn" disabled={submitting}>
        {submitting ? 'Envoi en cours...' : 'Créer la quête'}
      </button>
    </form>
  );
}
