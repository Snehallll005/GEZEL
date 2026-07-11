import { useState } from "react";
import { Link } from "react-router-dom";

export default function Projects() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.topbar}>
          <Link to="/dashboard" style={styles.backLink}>
            ← Dashboard
          </Link>

          <button
            type="button"
            onClick={() => setShowForm(true)}
            style={styles.primaryButton}
          >
            + New Project
          </button>
        </div>

        <p style={styles.purpleText}>PROJECT HUB</p>

        <h1 style={styles.heading}>Discover Projects</h1>

        <p style={styles.subheading}>
          Create ideas, discover opportunities and build with
          other developers.
        </p>

        <div style={styles.searchRow}>
          <input
            type="search"
            placeholder="Search projects, skills or technology..."
            style={styles.input}
          />

          <select style={styles.select}>
            <option>All Categories</option>
            <option>Web Development</option>
            <option>Artificial Intelligence</option>
            <option>Mobile App</option>
            <option>IoT</option>
          </select>

          <select style={styles.select}>
            <option>All Difficulties</option>
            <option>Beginner</option>
            <option>Intermediate</option>
            <option>Advanced</option>
          </select>
        </div>

        <div style={styles.emptyState}>
          <div style={styles.emptyIcon}>⌘</div>

          <h2>No projects published yet</h2>

          <p style={styles.emptyText}>
            Create the first project on GEZEL and start finding
            compatible collaborators.
          </p>

          <button
            type="button"
            onClick={() => setShowForm(true)}
            style={styles.primaryButton}
          >
            Create First Project
          </button>
        </div>

        {showForm && (
          <div style={styles.overlay}>
            <form style={styles.modal}>
              <div style={styles.modalHeader}>
                <div>
                  <p style={styles.purpleText}>
                    CREATE SOMETHING
                  </p>

                  <h2 style={{ margin: 0 }}>New Project</h2>
                </div>

                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  style={styles.closeButton}
                >
                  ×
                </button>
              </div>

              <input
                type="text"
                placeholder="Project title"
                style={styles.formInput}
              />

              <input
                type="text"
                placeholder="Tagline"
                style={styles.formInput}
              />

              <textarea
                placeholder="Project description"
                rows="5"
                style={styles.textarea}
              />

              <input
                type="text"
                placeholder="Tech stack: React, Node.js, MongoDB"
                style={styles.formInput}
              />

              <input
                type="text"
                placeholder="Required roles"
                style={styles.formInput}
              />

              <select style={styles.formInput}>
                <option>Web Development</option>
                <option>Artificial Intelligence</option>
                <option>Mobile App</option>
                <option>IoT</option>
                <option>Other</option>
              </select>

              <button
                type="button"
                style={styles.primaryButton}
              >
                Create Project
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#050816",
    color: "white",
    padding: "40px 24px",
    fontFamily: "Arial, sans-serif",
  },

  container: {
    maxWidth: "1200px",
    margin: "0 auto",
  },

  topbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },

  backLink: {
    color: "#cbd5e1",
    textDecoration: "none",
  },

  purpleText: {
    color: "#a78bfa",
    fontWeight: "700",
    letterSpacing: "2px",
    fontSize: "12px",
    marginTop: "35px",
  },

  heading: {
    fontSize: "42px",
    marginBottom: "10px",
  },

  subheading: {
    color: "#94a3b8",
  },

  primaryButton: {
    background: "#8b5cf6",
    color: "white",
    border: "none",
    padding: "13px 19px",
    borderRadius: "12px",
    fontWeight: "700",
    cursor: "pointer",
    textDecoration: "none",
  },

  searchRow: {
    display: "grid",
    gridTemplateColumns: "1fr 230px 200px",
    gap: "14px",
    marginTop: "35px",
  },

  input: {
    background: "#0d1222",
    border: "1px solid #334155",
    color: "white",
    padding: "14px",
    borderRadius: "12px",
  },

  select: {
    background: "#0d1222",
    border: "1px solid #334155",
    color: "white",
    padding: "14px",
    borderRadius: "12px",
  },

  emptyState: {
    minHeight: "430px",
    border: "1px dashed #334155",
    borderRadius: "24px",
    marginTop: "30px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center",
    background: "#090d1a",
  },

  emptyIcon: {
    width: "72px",
    height: "72px",
    borderRadius: "20px",
    background: "#1e1b4b",
    color: "#a78bfa",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "34px",
  },

  emptyText: {
    color: "#64748b",
    maxWidth: "500px",
    lineHeight: "1.6",
  },

  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.75)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
  },

  modal: {
    width: "100%",
    maxWidth: "620px",
    background: "#0d1222",
    border: "1px solid #334155",
    borderRadius: "24px",
    padding: "28px",
  },

  modalHeader: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "24px",
  },

  closeButton: {
    background: "#1e293b",
    color: "white",
    border: "none",
    width: "38px",
    height: "38px",
    borderRadius: "10px",
    fontSize: "24px",
    cursor: "pointer",
  },

  formInput: {
    width: "100%",
    boxSizing: "border-box",
    background: "#111827",
    color: "white",
    border: "1px solid #334155",
    borderRadius: "12px",
    padding: "14px",
    marginBottom: "14px",
  },

  textarea: {
    width: "100%",
    boxSizing: "border-box",
    resize: "none",
    background: "#111827",
    color: "white",
    border: "1px solid #334155",
    borderRadius: "12px",
    padding: "14px",
    marginBottom: "14px",
  },
};