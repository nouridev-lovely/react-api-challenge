import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import DashboardPage from './pages/DashboardPage';
import QuestsPage from './pages/QuestsPage';
import NewQuestPage from './pages/NewQuestPage';
import QuestDetailsPage from './pages/QuestDetailsPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/quests" element={<QuestsPage />} />
        <Route path="/quests/new" element={<NewQuestPage />} />
        <Route path="/quests/:id" element={<QuestDetailsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Layout>
  );
}
