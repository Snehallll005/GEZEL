import { Link, useNavigate } from "react-router-dom";

const readUser = () => {
  try {
    const storedUser = localStorage.getItem("gezel_user");

    return storedUser ? JSON.parse(storedUser) : null;
  } catch {
    return null;
  }
};

export default function Dashboard() {
  const navigate = useNavigate();
  const user = readUser();

  const firstName =
    user?.name?.split(" ")[0] ||
    user?.username ||
    "Builder";

  const handleLogout = () => {
    localStorage.removeItem("gezel_token");
    localStorage.removeItem("gezel_user");

    navigate("/login", {
      replace: true,
    });
  };

  return (
    <div style={styles.page}>
      <aside style={styles.sidebar}>
        <Link to="/" style={styles.logo}>
          GEZEL
        </Link>

        <div style={styles.profileCard}>
          <div style={styles.avatar}>
            {firstName.charAt(0).toUpperCase()}
          </div>

          <div>
            <p style={styles.profileName}>{firstName}</p>
            <p style={styles.profileRole}>Builder profile</p>
          </div>
        </div>

        <nav style={styles.nav}>
          <Link to="/dashboard" style={styles.activeLink}>
            Dashboard
          </Link>

          <Link to="/projects" style={styles.navLink}>
            Projects
          </Link>

          <Link to="/matches" style={styles.navLink}>
            Smart Matches
          </Link>
        </nav>

        <button
          type="button"
          onClick={handleLogout}
          style={styles.logout}
        >
          Logout
        </button>
      </aside>

      <main style={styles.main}>
        <header style={styles.header}>
          <div>
            <p style={styles.eyebrow}>BUILDER WORKSPACE</p>

            <h1 style={styles.heading}>
              Welcome back, {firstName}
            </h1>

            <p style={styles.description}>
              Build projects that deserve attention.
            </p>
          </div>

          <Link to="/projects" style={styles.primaryButton}>
            + Create Project
          </Link>
        </header>

        <section style={styles.statsGrid}>
          <StatCard
            value="0"
            title="Your Projects"
            text="Projects created by you"
          />

          <StatCard
            value="0"
            title="Smart Matches"
            text="Recommended collaborations"
          />

          <StatCard
            value="0"
            title="Applications"
            text="Your collaboration requests"
          />
        </section>

        <section style={styles.contentGrid}>
          <article style={styles.largeCard}>
            <div style={styles.cardTop}>
              <div>
                <h2 style={styles.cardHeading}>
                  Your projects
                </h2>

                <p style={styles.cardText}>
                  Manage your active project portfolio.
                </p>
              </div>

              <Link to="/projects" style={styles.viewLink}>
                View all
              </Link>
            </div>

            <div style={styles.emptyState}>
              <div style={styles.emptyIcon}>⌘</div>

              <h3 style={styles.emptyHeading}>
                No projects yet
              </h3>

              <p style={styles.emptyText}>
                Create your first project and let GEZEL find
                compatible collaborators.
              </p>

              <Link
                to="/projects"
                style={styles.secondaryButton}
              >
                Create first project
              </Link>
            </div>
          </article>

          <article style={styles.matchCard}>
            <p style={styles.matchEyebrow}>SMART MATCHING</p>

            <h2 style={styles.matchHeading}>
              Find your ideal collaborators.
            </h2>

            <p style={styles.matchText}>
              Match project requirements with developer skills
              and discover stronger teams.
            </p>

            <Link to="/matches" style={styles.matchLink}>
              Explore matches →
            </Link>
          </article>
        </section>
      </main>
    </div>
  );
}

function StatCard({ value, title, text }) {
  return (
    <article style={styles.statCard}>
      <p style={styles.statValue}>{value}</p>
      <h3 style={styles.statTitle}>{title}</h3>
      <p style={styles.statText}>{text}</p>
    </article>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    background: "#050816",
    color: "white",
    fontFamily: "Arial, sans-serif",
  },

  sidebar: {
    width: "250px",
    minHeight: "100vh",
    padding: "28px 20px",
    boxSizing: "border-box",
    borderRight: "1px solid #1e293b",
    background: "#080c18",
    display: "flex",
    flexDirection: "column",
  },

  logo: {
    color: "white",
    textDecoration: "none",
    fontSize: "25px",
    fontWeight: "900",
    letterSpacing: "6px",
  },

  profileCard: {
    marginTop: "34px",
    padding: "14px",
    borderRadius: "16px",
    background: "#0d1222",
    border: "1px solid #1e293b",
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },

  avatar: {
    width: "42px",
    height: "42px",
    borderRadius: "14px",
    background:
      "linear-gradient(135deg, #8b5cf6, #06b6d4)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "900",
  },

  profileName: {
    margin: 0,
    fontWeight: "800",
  },

  profileRole: {
    margin: "4px 0 0",
    color: "#64748b",
    fontSize: "12px",
  },

  nav: {
    marginTop: "34px",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },

  activeLink: {
    padding: "13px 15px",
    borderRadius: "12px",
    background: "#7c3aed",
    color: "white",
    textDecoration: "none",
    fontWeight: "700",
  },

  navLink: {
    padding: "13px 15px",
    borderRadius: "12px",
    background: "#0d1222",
    color: "#cbd5e1",
    textDecoration: "none",
    fontWeight: "600",
  },

  logout: {
    marginTop: "auto",
    background: "transparent",
    border: "none",
    textAlign: "left",
    color: "#fca5a5",
    padding: "14px",
    cursor: "pointer",
    fontWeight: "700",
  },

  main: {
    flex: 1,
    padding: "42px",
    boxSizing: "border-box",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "20px",
  },

  eyebrow: {
    color: "#a78bfa",
    letterSpacing: "2px",
    fontWeight: "800",
    fontSize: "12px",
    margin: 0,
  },

  heading: {
    fontSize: "42px",
    margin: "12px 0 8px",
  },

  description: {
    color: "#94a3b8",
    margin: 0,
  },

  primaryButton: {
    color: "white",
    textDecoration: "none",
    padding: "14px 20px",
    borderRadius: "13px",
    background:
      "linear-gradient(135deg, #8b5cf6, #6366f1)",
    fontWeight: "800",
  },

  statsGrid: {
    marginTop: "34px",
    display: "grid",
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
    gap: "20px",
  },

  statCard: {
    padding: "24px",
    borderRadius: "20px",
    background: "#0d1222",
    border: "1px solid #1e293b",
  },

  statValue: {
    fontSize: "34px",
    fontWeight: "900",
    margin: 0,
  },

  statTitle: {
    margin: "12px 0 6px",
  },

  statText: {
    margin: 0,
    color: "#64748b",
    fontSize: "14px",
  },

  contentGrid: {
    marginTop: "22px",
    display: "grid",
    gridTemplateColumns: "1.6fr 1fr",
    gap: "20px",
  },

  largeCard: {
    padding: "28px",
    borderRadius: "22px",
    background: "#0d1222",
    border: "1px solid #1e293b",
  },

  cardTop: {
    display: "flex",
    justifyContent: "space-between",
  },

  cardHeading: {
    margin: 0,
    fontSize: "24px",
  },

  cardText: {
    color: "#64748b",
  },

  viewLink: {
    color: "#a78bfa",
    textDecoration: "none",
    fontWeight: "700",
  },

  emptyState: {
    minHeight: "260px",
    marginTop: "20px",
    borderRadius: "18px",
    border: "1px dashed #334155",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    padding: "20px",
  },

  emptyIcon: {
    width: "64px",
    height: "64px",
    borderRadius: "18px",
    background: "#1e1b4b",
    color: "#c4b5fd",
    fontSize: "30px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },

  emptyHeading: {
    marginBottom: "5px",
  },

  emptyText: {
    maxWidth: "420px",
    color: "#64748b",
    lineHeight: "1.6",
  },

  secondaryButton: {
    marginTop: "10px",
    padding: "12px 17px",
    borderRadius: "11px",
    background: "white",
    color: "#0f172a",
    textDecoration: "none",
    fontWeight: "800",
  },

  matchCard: {
    padding: "30px",
    borderRadius: "22px",
    border: "1px solid #312e81",
    background:
      "linear-gradient(135deg, rgba(124,58,237,0.25), rgba(6,182,212,0.1))",
  },

  matchEyebrow: {
    color: "#c4b5fd",
    letterSpacing: "2px",
    fontSize: "12px",
    fontWeight: "800",
  },

  matchHeading: {
    fontSize: "29px",
    lineHeight: "1.25",
  },

  matchText: {
    color: "#94a3b8",
    lineHeight: "1.7",
  },

  matchLink: {
    display: "inline-block",
    marginTop: "22px",
    color: "#c4b5fd",
    textDecoration: "none",
    fontWeight: "800",
  },
};