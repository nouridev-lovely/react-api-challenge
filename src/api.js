const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

async function handleResponse(response) {
  if (!response.ok) {
    let message = 'Erreur serveur';

    try {
      const errorData = await response.json();
      if (errorData.message) {
        message = errorData.message;
      }
    } catch (error) {
      // Le backend n'a peut-être pas renvoyé de JSON.
    }

    throw new Error(message);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

export async function getQuestStats() {
  const response = await fetch(`${API_BASE_URL}/quests/stats`);
  return handleResponse(response);
}

export async function getQuests(filters = {}) {
  const params = new URLSearchParams();

  if (filters.search) {
    params.append('search', filters.search);
  }

  if (filters.status) {
    params.append('status', filters.status);
  }

  if (filters.difficulty) {
    params.append('difficulty', filters.difficulty);
  }

  const queryString = params.toString();
  const url = queryString
    ? `${API_BASE_URL}/quests?${queryString}`
    : `${API_BASE_URL}/quests`;

  const response = await fetch(url);
  return handleResponse(response);
}

export async function getQuestById(id) {
  const response = await fetch(`${API_BASE_URL}/quests/${id}`);
  return handleResponse(response);
}

export async function createQuest(quest) {
  const response = await fetch(`${API_BASE_URL}/quests`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(quest)
  });

  return handleResponse(response);
}

export async function updateQuestStatus(id, status) {
  const response = await fetch(`${API_BASE_URL}/quests/${id}/status`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ status })
  });

  return handleResponse(response);
}

export async function deleteQuest(id) {
  const response = await fetch(`${API_BASE_URL}/quests/${id}`, {
    method: 'DELETE'
  });

  return handleResponse(response);
}
