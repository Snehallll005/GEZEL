import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const API_URL =
  import.meta.env.VITE_API_BASE_URL ||
  "http://localhost:5000/api";

export default function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    skills: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setLoading(true);
    setError("");
    setSuccess("");

    const payload = {
      name: formData.name.trim(),
      email: formData.email.trim().toLowerCase(),
      password: formData.password,
      skills: formData.skills
        .split(",")
        .map((skill) => skill.trim())
        .filter(Boolean),
    };

    try {
      const response = await axios.post(
        `${API_URL}/auth/register`,
        payload,
        {
          headers: {
            "Content-Type": "application/json",
          },
        },
      );

      const responseData = response.data?.data || response.data;

      const token =
        responseData?.token ||
        responseData?.accessToken ||
        response.data?.token ||
        response.data?.accessToken;

      const user =
        responseData?.user ||
        response.data?.user ||
        responseData;

      if (token) {
        localStorage.setItem("gezel_token", token);
      }

      if (user) {
        localStorage.setItem(
          "gezel_user",
          JSON.stringify(user),
        );
      }

      setSuccess("Account created successfully.");

      setTimeout(() => {
        navigate("/dashboard");
      }, 700);
    } catch (requestError) {
      console.error("Registration error:", requestError);

      setError(
        requestError.response?.data?.message ||
          requestError.response?.data?.error ||
          requestError.message ||
          "Unable to create account.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <form onSubmit={handleSubmit} style={styles.form}>
        <p style={styles.brand}>GEZEL</p>

        <h1 style={styles.heading}>Create your account</h1>

        <p style={styles.description}>
          Create your builder profile and start collaborating.
        </p>

        {error && <div style={styles.error}>{error}</div>}

        {success && (
          <div style={styles.success}>{success}</div>
        )}

        <label style={styles.label}>Full name</label>

        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter your full name"
          required
          minLength={2}
          style={styles.input}
        />

        <label style={styles.label}>Email</label>

        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter your email"
          required
          style={styles.input}
        />

        <label style={styles.label}>Password</label>

        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Minimum 6 characters"
          required
          minLength={6}
          style={styles.input}
        />

        <label style={styles.label}>Skills</label>

        <input
          type="text"
          name="skills"
          value={formData.skills}
          onChange={handleChange}
          placeholder="React, Node.js, MongoDB"
          style={styles.input}
        />

        <p style={styles.helperText}>
          Separate multiple skills using commas.
        </p>

        <button
          type="submit"
          disabled={loading}
          style={{
            ...styles.button,
            opacity: loading ? 0.65 : 1,
            cursor: loading ? "not-allowed" : "pointer",
          }}
        >
          {loading ? "Creating account..." : "Create account"}
        </button>

        <p style={styles.footerText}>
          Already have an account?{" "}
          <Link to="/login" style={styles.link}>
            Sign in
          </Link>
        </p>
      </form>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#050816",
    color: "white",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "24px",
    fontFamily: "Arial, sans-serif",
  },

  form: {
    width: "100%",
    maxWidth: "440px",
    background: "#0d1222",
    padding: "34px",
    borderRadius: "24px",
    border: "1px solid #1e293b",
    boxSizing: "border-box",
  },

  brand: {
    color: "#a78bfa",
    fontSize: "13px",
    fontWeight: "800",
    letterSpacing: "4px",
    margin: "0 0 14px",
  },

  heading: {
    margin: 0,
    fontSize: "34px",
  },

  description: {
    color: "#94a3b8",
    lineHeight: "1.6",
    marginBottom: "26px",
  },

  label: {
    display: "block",
    color: "#cbd5e1",
    fontSize: "14px",
    fontWeight: "600",
    marginBottom: "8px",
  },

  input: {
    width: "100%",
    boxSizing: "border-box",
    padding: "14px",
    marginBottom: "16px",
    borderRadius: "12px",
    border: "1px solid #334155",
    background: "#111827",
    color: "white",
    outline: "none",
    fontSize: "15px",
  },

  helperText: {
    color: "#64748b",
    fontSize: "12px",
    marginTop: "-8px",
    marginBottom: "20px",
  },

  button: {
    width: "100%",
    padding: "14px",
    border: "none",
    borderRadius: "12px",
    background: "#8b5cf6",
    color: "white",
    fontWeight: "700",
    fontSize: "16px",
  },

  error: {
    background: "rgba(239, 68, 68, 0.12)",
    border: "1px solid rgba(239, 68, 68, 0.3)",
    color: "#fca5a5",
    padding: "12px",
    borderRadius: "10px",
    marginBottom: "18px",
    fontSize: "14px",
  },

  success: {
    background: "rgba(34, 197, 94, 0.12)",
    border: "1px solid rgba(34, 197, 94, 0.3)",
    color: "#86efac",
    padding: "12px",
    borderRadius: "10px",
    marginBottom: "18px",
    fontSize: "14px",
  },

  footerText: {
    textAlign: "center",
    color: "#94a3b8",
    marginTop: "22px",
    fontSize: "14px",
  },

  link: {
    color: "#a78bfa",
    fontWeight: "700",
    textDecoration: "none",
  },
};