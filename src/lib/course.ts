import type { AdultWeek, Exercise, KidsWeek, Rubric } from "@/content/types";
import type { Json } from "@/integrations/supabase/types";

export type ProgressRecord = {
  activity_key: string;
  score: number;
  max_score: number;
  attempts: number;
  completed: boolean;
  data: { [key: string]: Json | undefined };
};

export type ClassroomData = {
  access: boolean;
  reason?: string;
  canSubmit: boolean;
  canTeach: boolean;
  course: {
    id: string;
    title: string;
    audience: "kids" | "adults";
    start_date: string | null;
    end_date: string | null;
    pass_grade: number;
    min_attendance: number;
    weights: Record<string, number>;
  } | null;
  group: { id: string; name: string; schedule: string; meeting_url: string } | null;
  weeks: (AdultWeek | KidsWeek)[];
  final: {
    examDescription: string;
    exam: Exercise[];
    oralDescription: string;
    oralRubric: Rubric;
  } | null;
  progress: ProgressRecord[];
  submissions: {
    id: string;
    week: number;
    text_answer: string;
    file_path: string | null;
    file_type: string | null;
    grade: number | null;
    feedback: string | null;
    created_at: string;
  }[];
  attendance: { week: number; status: string }[];
  announcements: { id: string; title: string; body: string; created_at: string }[];
  englishModules: {
    id: number;
    slug: string;
    short: string;
    title: string;
    summary: string;
    sections: {
      title: string;
      body?: string;
      formula?: string[];
      table?: { head: string[]; rows: string[][] };
      examples?: { aff: string[][]; neg: string[][]; int: string[][] };
      alert?: string;
    }[];
    exercises: (
      | { id: string; type: "mc"; prompt: string; options: string[] }
      | { id: string; type: "text"; prompt: string; placeholder?: string }
    )[];
  }[];
};

const MALE_SPEAKERS = new Set([
  "Sergio",
  "Camilo",
  "Andrés",
  "Paulo",
  "Tonico",
  "Davi",
  "Léo",
  "Garçom",
  "Senhor",
  "Feirante",
]);
const FEMALE_SPEAKERS = new Set([
  "Laura",
  "Beatriz",
  "Lucía",
  "Mariana",
  "Daniela",
  "Lia",
  "Professora",
  "Vovó Rosa",
  "Recepcionista",
]);
const MALE_VOICE_PATTERN = /antonio|felipe|daniel|male|homem/i;
const FEMALE_VOICE_PATTERN = /francisca|luciana|leticia|maria|female|mulher/i;

export function selectPortugueseVoice(voices: readonly SpeechSynthesisVoice[], speaker?: string) {
  const portugueseVoices = voices
    .filter((voice) => voice.lang.toLowerCase().startsWith("pt"))
    .sort((first, second) => {
      const firstIsBrazilian = first.lang.toLowerCase().startsWith("pt-br");
      const secondIsBrazilian = second.lang.toLowerCase().startsWith("pt-br");
      return Number(secondIsBrazilian) - Number(firstIsBrazilian);
    });
  if (speaker && MALE_SPEAKERS.has(speaker)) {
    return (
      portugueseVoices.find((voice) => MALE_VOICE_PATTERN.test(voice.name)) ?? portugueseVoices[0]
    );
  }
  if (speaker && FEMALE_SPEAKERS.has(speaker)) {
    return (
      portugueseVoices.find((voice) => FEMALE_VOICE_PATTERN.test(voice.name)) ?? portugueseVoices[0]
    );
  }
  return portugueseVoices[0];
}

let pendingVoiceLoad: (() => void) | null = null;

export function speakPortuguese(text: string, speaker?: string) {
  if (!("speechSynthesis" in window)) return;
  const synthesis = window.speechSynthesis;
  if (pendingVoiceLoad) {
    synthesis.onvoiceschanged = null;
    pendingVoiceLoad = null;
  }
  synthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text.replaceAll("*", ""));
  utterance.lang = "pt-BR";

  const isMale = speaker ? MALE_SPEAKERS.has(speaker) : false;
  const isFemale = speaker ? FEMALE_SPEAKERS.has(speaker) : false;
  if (isMale) {
    utterance.pitch = 0.78;
    utterance.rate = 0.8;
  } else if (isFemale) {
    utterance.pitch = 1.22;
    utterance.rate = 0.86;
  } else {
    utterance.pitch = 1;
    utterance.rate = 0.82;
  }

  const speak = () => {
    const voice = selectPortugueseVoice(synthesis.getVoices(), speaker);
    if (voice) utterance.voice = voice;
    synthesis.speak(utterance);
  };

  if ((isMale || isFemale) && synthesis.getVoices().length === 0) {
    pendingVoiceLoad = speak;
    synthesis.onvoiceschanged = () => {
      synthesis.onvoiceschanged = null;
      pendingVoiceLoad = null;
      speak();
    };
    return;
  }
  speak();
}

export function activityCount(exercises: Exercise[]) {
  return exercises.reduce((total, exercise) => {
    if ("items" in exercise) return total + exercise.items.length;
    if ("pairs" in exercise) return total + exercise.pairs.length;
    if ("turns" in exercise) return total + exercise.turns.length;
    return total + 1;
  }, 0);
}
