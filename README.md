# Quest Board Academy - Frontend React

Projet React/Vite pensé pour un exercice Spring Boot.

## Idée pédagogique
Tu fournis **ce frontend** aux élèves.
Leur mission est de **créer l'API Spring Boot** capable de faire fonctionner l'application.

Le projet contient volontairement plusieurs appels API :
- affichage de statistiques
- liste filtrée
- détail d'un élément
- création
- modification du statut
- suppression

## Lancement du projet
```bash
npm install
npm run dev
```

Le frontend attend une API disponible sur :
`http://localhost:8080/api`

## Fonctionnalités visibles côté frontend
- Dashboard avec statistiques
- Liste des quêtes
- Recherche
- Filtrage par statut
- Filtrage par difficulté
- Formulaire d'ajout
- Page détail
- Mise à jour du statut
- Suppression

## Conseils pour l'enseignant
Tu peux distribuer uniquement le projet React aux élèves.
Ensuite, à eux d'analyser :
- les routes appelées
- les méthodes HTTP
- les paramètres de requête
- les objets JSON attendus
- la structure des données

## Structure possible de l'entité principale côté backend
Une entité `Quest` peut par exemple contenir :
- id
- title
- clientName
- city
- reward
- difficulty
- status
- urgent
- description

## Endpoints que le frontend attend
Les élèves peuvent les retrouver dans le code, mais voici la logique générale :
- `GET /api/quests/stats`
- `GET /api/quests`
- `GET /api/quests/{id}`
- `POST /api/quests`
- `PATCH /api/quests/{id}/status`
- `DELETE /api/quests/{id}`

## Exemple de retour JSON attendu pour une quête
```json
{
  "id": 1,
  "title": "Dragon à calmer dans la forêt sombre",
  "clientName": "Maire d'Eldenwood",
  "city": "Eldenwood",
  "reward": 450,
  "difficulty": "HARD",
  "status": "OPEN",
  "urgent": true,
  "description": "Un dragon perturbe le commerce local et terrorise les habitants."
}
```

## Exemple de retour JSON pour les statistiques
```json
{
  "total": 12,
  "open": 5,
  "inProgress": 4,
  "completed": 3,
  "urgent": 2
}
```

## Idées d'amélioration
- pagination
- validation des données
- Swagger
- authentification JWT
- relation avec une entité `GuildMember` ou `Client`


## Mise en ligne

Ce projet peut être déployé sur Vercel ou Netlify.

### Important
Le frontend utilise une variable d'environnement :

`VITE_API_BASE_URL`

Exemple :

`VITE_API_BASE_URL=https://ton-backend-en-ligne.example.com/api`

Si cette variable n'est pas définie, le projet utilisera par défaut :

`http://localhost:8080/api`

### Vercel
- Importer le projet sur Vercel
- Ajouter la variable `VITE_API_BASE_URL` dans les paramètres du projet
- Déployer

### Netlify
- Importer le projet sur Netlify
- Build command : `npm run build`
- Publish directory : `dist`
- Ajouter la variable `VITE_API_BASE_URL`
- Déployer
