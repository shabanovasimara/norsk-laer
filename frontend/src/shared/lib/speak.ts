// Brauzerin daxili səsləndirmə (Web Speech API) ilə norveçcə tələffüz
export const canSpeak = () => typeof window !== "undefined" && "speechSynthesis" in window;

export function speak(text: string, lang = "nb-NO") {
  if (!canSpeak()) return;
  const synth = window.speechSynthesis;
  synth.cancel();
  const utterance = new SpeechSynthesisUtterance(text.replace(/\s*\/\s*/g, ", "));
  utterance.lang = lang;
  utterance.rate = 0.85;
  const voice = synth
    .getVoices()
    .find((v) => v.lang === "nb-NO" || v.lang === "no-NO" || v.lang.startsWith("nb") || v.lang.startsWith("no"));
  if (voice) utterance.voice = voice;
  synth.speak(utterance);
}
