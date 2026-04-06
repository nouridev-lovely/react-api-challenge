import { NavLink } from 'react-router-dom';

export default function Layout({ children }) {
  return (
    <div className="app-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">Quest Board Academy</p>
          <h1>Le frontend existe. À eux de créer l'API.</h1>
        </div>

        <nav className="main-nav">
          <NavLink to="/">Dashboard</NavLink>
          <NavLink to="/quests">Quêtes</NavLink>
          <NavLink to="/quests/new">Nouvelle quête</NavLink>
        </nav>
      </header>

      <main className="page-content">{children}</main>
    </div>
  );
}
