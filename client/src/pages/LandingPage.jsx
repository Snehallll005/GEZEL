export default function LandingPage() {
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#050816",
        color: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
      }}
    >
      <div
        style={{
          maxWidth: "800px",
          textAlign: "center",
        }}
      >
        <p
          style={{
            color: "#a78bfa",
            fontWeight: "700",
            letterSpacing: "4px",
          }}
        >
          WELCOME TO GEZEL
        </p>

        <h1
          style={{
            fontSize: "56px",
            lineHeight: "1.1",
            marginTop: "20px",
          }}
        >
          Build better projects with the right people.
        </h1>

        <p
          style={{
            color: "#94a3b8",
            fontSize: "18px",
            lineHeight: "1.7",
            marginTop: "24px",
          }}
        >
          Discover projects, find teammates and create portfolio-worthy work.
        </p>

        <div
          style={{
            display: "flex",
            gap: "16px",
            justifyContent: "center",
            marginTop: "32px",
          }}
        >
          <a
            href="/register"
            style={{
              backgroundColor: "#8b5cf6",
              color: "white",
              padding: "14px 24px",
              borderRadius: "14px",
              textDecoration: "none",
              fontWeight: "700",
            }}
          >
            Get started
          </a>

          <a
            href="/login"
            style={{
              border: "1px solid #334155",
              color: "white",
              padding: "14px 24px",
              borderRadius: "14px",
              textDecoration: "none",
              fontWeight: "700",
            }}
          >
            Sign in
          </a>
        </div>
      </div>
    </div>
  );
}