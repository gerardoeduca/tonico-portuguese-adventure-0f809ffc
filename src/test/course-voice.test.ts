import { describe, expect, it } from "vitest";
import { selectPortugueseVoice } from "@/lib/course";

const voice = (name: string, lang: string) => ({ name, lang }) as SpeechSynthesisVoice;

describe("Portuguese dialogue voices", () => {
  it("selects a matching male Portuguese voice", () => {
    const voices = [voice("Luciana", "pt-BR"), voice("Felipe", "pt-BR"), voice("Daniel", "en-US")];

    expect(selectPortugueseVoice(voices, "Paulo")?.name).toBe("Felipe");
  });

  it("selects a matching female Portuguese voice", () => {
    const voices = [
      voice("Antonio", "pt-BR"),
      voice("Francisca", "pt-BR"),
      voice("Maria", "pt-PT"),
    ];

    expect(selectPortugueseVoice(voices, "Laura")?.name).toBe("Francisca");
  });

  it("uses a Brazilian Portuguese fallback if the voice name does not identify a gender", () => {
    const voices = [voice("Luciana", "pt-PT"), voice("Google português do Brasil", "pt-BR")];

    expect(selectPortugueseVoice(voices, "Narrador")?.name).toBe("Google português do Brasil");
    expect(selectPortugueseVoice(voices, "Paulo")?.name).toBe("Google português do Brasil");
  });

  it("returns no voice when the browser has no Portuguese voices", () => {
    expect(selectPortugueseVoice([voice("Samantha", "en-US")], "Laura")).toBeUndefined();
  });
});
