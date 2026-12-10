import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import MesaCard from "../components/MesaCard";

describe("Componente MesaCard", () => {
  it("muestra los datos de una mesa disponible y permite seleccionarla", () => {
    const mockSeleccionar = vi.fn();
    const mesa = { id: "Mesa 01", cap: "Cap. 2 pers.", estado: "DISPONIBLE" };

    render(
      <MesaCard
        mesa={mesa}
        index={0}
        seleccionada={false}
        onSeleccionar={mockSeleccionar}
      />,
    );

    expect(screen.getByText("Mesa 01")).toBeInTheDocument();
    expect(screen.getByText("DISPONIBLE")).toBeInTheDocument();

    fireEvent.click(screen.getByText("Mesa 01"));
    expect(mockSeleccionar).toHaveBeenCalledWith("Mesa 01");
  });

  it("muestra OCUPADA y no permite seleccionarla al hacer clic", () => {
    const mockSeleccionar = vi.fn();
    const mesa = { id: "Mesa 03", cap: "Cap. 4 pers.", estado: "OCUPADA" };

    render(
      <MesaCard
        mesa={mesa}
        index={2}
        seleccionada={false}
        onSeleccionar={mockSeleccionar}
      />,
    );

    expect(screen.getByText("OCUPADA")).toBeInTheDocument();

    fireEvent.click(screen.getByText("Mesa 03"));
    expect(mockSeleccionar).not.toHaveBeenCalled();
  });
});
