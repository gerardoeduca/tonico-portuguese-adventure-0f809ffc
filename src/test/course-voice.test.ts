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

  it("does not guess a voice for an unknown speaker", () => {
    expect(selectPortugueseVoice([voice("Francisca", "pt-BR")], "Narrador")).toBeUndefined();
  });
});
