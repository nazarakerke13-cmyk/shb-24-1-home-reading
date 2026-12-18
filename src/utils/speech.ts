export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

function getEnglishVoice(): SpeechSynthesisVoice | null {
  if (!isSpeechSupported()) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;
  return (
    voices.find((v) => v.lang.toLowerCase() === 'en-gb') ||
    voices.find((v) => v.lang.toLowerCase() === 'en-us') ||
    voices.find((v) => v.lang.toLowerCase().startsWith('en')) ||
    null
  );
}

export function stopSpeaking(): void {
  if (!isSpeechSupported()) return;
  window.speechSynthesis.cancel();
}

export function speakText(text: string, rate = 1): void {
  if (!isSpeechSupported()) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  const voice = getEnglishVoice();
  if (voice) utterance.voice = voice;
  utterance.lang = voice?.lang || 'en-US';
  utterance.rate = rate;
  window.speechSynthesis.speak(utterance);
}

export function speakParagraphs(
  paragraphs: string[],
  rate: number,
  onParagraphChange: (index: number | null) => void,
  isCancelled: () => boolean
): void {
  if (!isSpeechSupported() || paragraphs.length === 0) {
    onParagraphChange(null);
    return;
  }

  window.speechSynthesis.cancel();

  const playNext = (idx: number) => {
    if (isCancelled() || idx >= paragraphs.length) {
      onParagraphChange(null);
      return;
    }
    onParagraphChange(idx);
    const utterance = new SpeechSynthesisUtterance(paragraphs[idx]);
    const voice = getEnglishVoice();
    if (voice) utterance.voice = voice;
    utterance.lang = voice?.lang || 'en-US';
    utterance.rate = rate;

    utterance.onend = () => {
      if (!isCancelled()) {
        playNext(idx + 1);
      }
    };
    utterance.onerror = () => {
      onParagraphChange(null);
    };

    window.speechSynthesis.speak(utterance);
  };

  playNext(0);
}
