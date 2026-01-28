import { useAuth } from "../contexts/AuthContext";

function DashboardPage() {
   const { user } = useAuth();
  return (
    <div className="page dashboard-page">
      <h1>Kezdőlap</h1>
      <div className="dashboard-content">
        <div className="welcome-section">
          <h1>Üdvözöljük a Book & Beauty oldalon {user?.name}!</h1>
           <p>
            Email: <strong>{user?.email}</strong>
          </p>
        <h3>Ahol a szépség a legfontosabb!</h3>
        </div>

      </div>
    </div>
  );
}

export default DashboardPage;