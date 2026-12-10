import { describe,expect,it } from "vitest";
import { chordTextToChordPro,plainLyricsFromChordText } from "../src/lib/chord-text";
describe("texto cifrado",()=>{it("associa uma linha de acordes à letra abaixo",()=>expect(chordTextToChordPro("C     G\nGraça divina")).toBe("[C]Graça [G]divina"));it("preserva cifras entre colchetes e remove acordes da letra simples",()=>{expect(chordTextToChordPro("[Am]Eu [E]sei")).toBe("[Am]Eu [E]sei");expect(plainLyricsFromChordText("[Am]Eu [E]sei")).toBe("Eu sei");});});
