import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import ThemeProvider from "@/providers/theme-provider.tsx";
import HeaderMobileNavOverlay from "@/components/header/header-mobile/header-mobile-nav-overlay.tsx";

jest.mock("@/context/auth/hooks/use-auth.ts", () => ({
  useAuth: () => ({ isAuthenticated: true }),
}));

test("View Dashboard opens the signed-in map route", () => {
  render(
    <MemoryRouter>
      <ThemeProvider>
        <HeaderMobileNavOverlay isOpen toggleNavOpen={jest.fn()} />
      </ThemeProvider>
    </MemoryRouter>,
  );
  expect(screen.getByRole("link", { name: "View Dashboard" })).toHaveAttribute(
    "href",
    "/map",
  );
});
