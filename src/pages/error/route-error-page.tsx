import type { FC } from "react";
import { isRouteErrorResponse, useRouteError } from "react-router-dom";

const RouteErrorPage: FC = () => {
  const error = useRouteError();
  const message = (() => {
    if (isRouteErrorResponse(error)) {
      return `${String(error.status)} ${error.statusText}`;
    }

    if (error instanceof Error) {
      return error.message;
    }

    if (typeof error === "string") {
      return error;
    }

    return "Unknown error";
  })();

  const stack = error instanceof Error ? error.stack : undefined;

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "2rem",
        background: "#111",
        color: "#f5f5f5",
        fontFamily: "monospace",
      }}
    >
      <h1 style={{ marginTop: 0 }}>Something went wrong</h1>
      <p>{message}</p>
      {stack ? (
        <pre
          style={{
            whiteSpace: "pre-wrap",
            overflow: "auto",
            padding: "1rem",
            background: "#1c1c1c",
            borderRadius: "8px",
          }}
        >
          {stack}
        </pre>
      ) : null}
    </div>
  );
};

export default RouteErrorPage;
