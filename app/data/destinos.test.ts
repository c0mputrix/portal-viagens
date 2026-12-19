import { describe, it, expect } from "vitest";
import { destinos } from "./destinos";

describe("destinos", () => {
  it("tem pelo menos um destino", () => {
    expect(destinos.length).toBeGreaterThan(0);
  });

  it("todo destino tem slug, nome, descricao e imagem", () => {
    for (const d of destinos) {
      expect(d.slug).toBeTruthy();
      expect(d.nome).toBeTruthy();
      expect(d.descricao).toBeTruthy();
      expect(d.imagem).toMatch(/^https:\/\//);
    }
  });

  it("os slugs não se repetem", () => {
    const slugs = destinos.map((d) => d.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });
});