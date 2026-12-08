// ─────────────────────────────────────────────────────────────────────────────
// voice.js — global player for Pavan's cloned-voice clips (public/voice/*.wav).
// One clip plays at a time: starting a new one stops the previous. Components
// subscribe to know what's playing (VoiceButton, AIAgent).
// ─────────────────────────────────────────────────────────────────────────────

let audio = null;
let currentKey = null;
const listeners = new Set();

function notify() {
  listeners.forEach((l) => l(currentKey));
}

export function subscribeVoice(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function currentVoice() {
  return currentKey;
}

export function stopVoice() {
  if (audio) {
    audio.pause();
    audio = null;
  }
  currentKey = null;
  notify();
}

// Play a clip by key (filename without extension). Resolves true if playback
// started, false if it couldn't (missing file, blocked autoplay, …).
export function playVoice(key) {
  stopVoice();
  const a = new Audio(`/voice/${key}.wav`);
  audio = a;
  currentKey = key;
  notify();

  const clear = () => {
    if (currentKey === key) {
      currentKey = null;
      audio = null;
      notify();
    }
  };
  a.onended = clear;
  a.onerror = clear;

  return a.play().then(
    () => true,
    () => {
      clear();
      return false;
    }
  );
}

// Text shown when the chat plays a clip while the live LLM isn't connected.
// Only clips that are mapped somewhere belong here. The other recordings in
// public/voice/ (faq-*.wav) state figures and claims that no longer match the
// CV, so they are unmapped and their transcripts were removed (see git history).
// Re-record with CV-matching wording, then add the transcript back here.
export const VOICE_SCRIPTS = {
  fallback:
    "Good question — I don't have that detail on hand, but reach me through the contact section or LinkedIn, and I'll answer it personally.",
};
