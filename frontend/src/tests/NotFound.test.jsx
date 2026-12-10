import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, it, expect } from "vitest";
import { NotFound } from "../pages/NotFound";

describe("Página NotFound (404)", () => {
  it("muestra el código 404 y el botón para volver al inicio", () => {
    render(
      <MemoryRouter>
        <NotFound />
      </MemoryRouter>,
    );

    expect(screen.getByText(/404/i)).toBeInTheDocument();
    expect(screen.getByRole("link")).toBeInTheDocument();
  });
});
