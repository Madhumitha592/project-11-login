import { Navigate, useNavigate } from "react-router-dom";
function Dashboard() {
  const navigate = useNavigate();

  const storedUser = sessionStorage.getItem("novaUser");
  const user = storedUser ? JSON.parse(storedUser) : null;

  const handleLogout = () => {
    sessionStorage.removeItem("novaUser");
    navigate("/", { replace: true });
  };

  if (!user) {
    return <Navigate to="/" replace />;
  }

  return (
    <main className="dashboard-page">
      <header className="dashboard-header">
        <div className="dashboard-logo">
          Smartify
        </div>

        <button
          className="logout-btn"
          onClick={handleLogout}
        >
          Logout
        </button>
      </header>

      <section className="dashboard-content">
        <div className="dashboard-welcome">
          <h1>Welcome, {user.name}!</h1>
          <p>
            You have successfully logged into your Smartify dashboard.
          </p>
        </div>

        <div className="dashboard-grid">
          <article className="dash-box">
            <h3>Account name</h3>
            <p>{user.name}</p>
          </article>

          <article className="dash-box">
            <h3>Email address</h3>
            <p>{user.email}</p>
          </article>

          <article className="dash-box">
            <h3>Login status</h3>
            <p className="active-status">● Active</p>
          </article>
        </div>
      </section>
    </main>
  );
}

export default Dashboard;