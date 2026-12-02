import type { FC } from "react";
import { Link } from "react-router-dom";

import { useColor } from "@/providers/theme-hooks";

const NotFoundPage: FC = () => {
  const background = useColor("surface.surface-l0");
  const panel = useColor("surface.surface-l1");
  const primaryText = useColor("content.content-primary");
  const secondaryText = useColor("content.content-secondary");
  const accent = useColor("background.background-brand");
  const accentInverse = useColor("content.content-primary-inverse");

  return (
    <section
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: background,
        padding: "2rem",
      }}
    >
      <div
        style={{
          maxWidth: 560,
          width: "100%",
          backgroundColor: panel,
          borderRadius: 16,
          padding: "3rem",
          textAlign: "center",
          boxShadow: "0 20px 60px rgba(15, 18, 34, 0.15)",
        }}
      >
        <p
          style={{
            fontSize: "0.9rem",
            textTransform: "uppercase",
            letterSpacing: "0.2em",
            color: secondaryText,
            marginBottom: "1rem",
          }}
        >
          404 · Page not found
        </p>
        <h1
          style={{
            fontSize: "2.5rem",
            color: primaryText,
            marginBottom: "1rem",
          }}
        >
          Lost in the city?
        </h1>
        <p
          style={{
            color: secondaryText,
            fontSize: "1.05rem",
            lineHeight: 1.6,
            marginBottom: "2.5rem",
          }}
        >
          We could not find the view you were looking for. Head back to the
          Urbanecho map or return to the landing page to keep exploring.
        </p>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "1rem",
            justifyContent: "center",
          }}
        >
          <Link
            to="/map"
            style={{
              backgroundColor: accent,
              color: accentInverse,
              padding: "0.85rem 1.75rem",
              borderRadius: 999,
              fontWeight: 600,
            }}
          >
            Go to map
          </Link>
          <Link
            to="/"
            style={{
              border: `1px solid ${accent}`,
              color: accent,
              padding: "0.85rem 1.75rem",
              borderRadius: 999,
              fontWeight: 600,
            }}
          >
            Back to landing
          </Link>
        </div>
      </div>
    </section>
  );
};

export default NotFoundPage;
