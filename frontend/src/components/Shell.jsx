import { Link } from "react-router-dom";

import { useAuth } from "../context/AuthContext";

export default function Shell({ title, children }) {
  const { user, logout } = useAuth();

  return (
    <div className="app-shell">
      <aside className="side-nav">
        <h1>Support AI</h1>
        <p className="muted">{user?.role?.toUpperCase()} console</p>
        <nav>
          <Link to="/">Home</Link>
          {user?.role === "user" && <Link to="/user">My Tickets</Link>}
          {user?.role === "agent" && <Link to="/agent">Agent Queue</Link>}
          {user?.role === "admin" && <Link to="/admin">Admin Analytics</Link>}
        </nav>
        <button className="ghost" onClick={logout}>Sign out</button>
      </aside>
      <main>
        <header className="top-head">
          <h2>{title}</h2>
        </header>
        {children}
      </main>
    </div>
  );
}
