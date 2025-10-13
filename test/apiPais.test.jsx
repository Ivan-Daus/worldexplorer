import React from "react"
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import InfoPais from "../src/components/apiPais";

const mockDatos = [
    { 
        cca3: "MEX",
        name: { common: "Mexico" }, 
        flags: { png: "" }, 
        region: "Americas", 
        languages: { spa: "Spanish" }, 
        population: 130000000 
    }
];

describe("Test de InfoPais", () => {
    it("Muestra los nombres de los países", () => {
        render(<InfoPais datosPais={mockDatos} />);
        expect(screen.getByText("Mexico")).toBeInTheDocument();
    });
});
