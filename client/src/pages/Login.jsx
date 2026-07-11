import { Link } from "react-router-dom";

export default function Login() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#050816",
        color: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
      }}
    >
      <form
        style={{
          width: "100%",
          maxWidth: "420px",
          background: "#0d1222",
          padding: "32px",
          borderRadius: "24px",
          border: "1px solid #1e293b",
        }}
      >
        <h1 style={{ fontSize: "34px", marginBottom: "8px" }}>
          Welcome back
        </h1>

        <p style={{ color: "#94a3b8", marginBottom: "28px" }}>
          Sign in to continue to GEZEL.
        </p>

        <input
          type="email"
          placeholder="Email"
          style={inputStyle}
        />

        <input
          type="password"
          placeholder="Password"
          style={inputStyle}
        />

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "14px",
            border: "none",
            borderRadius: "12px",
            background: "#8b5cf6",
            color: "white",
            fontWeight: "700",
            fontSize: "16px",
          }}
        >
          Sign in
        </button>

        <p
          style={{
            textAlign: "center",
            color: "#94a3b8",
            marginTop: "20px",
          }}
        >
          New here?{" "}
          <Link
            to="/register"
            style={{ color: "#a78bfa" }}
          >
            Create account
          </Link>
        </p>
      </form>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "14px",
  marginBottom: "16px",
  borderRadius: "12px",
  border: "1px solid #334155",
  background: "#111827",
  color: "white",
  outline: "none",
  boxSizing: "border-box",
};