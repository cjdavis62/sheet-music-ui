// Pure logic for the score app. No DOM or audio access, so it can be tested with `node --test`.

const NOTE_NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];

/** Convert a MIDI note number to frequency in Hz (A4 = MIDI 69 = 440 Hz by default). */
export function midiToFreq(midi, a4 = 440) {
  return a4 * Math.pow(2, (midi - 69) / 12);
}

/** Convert a frequency to the nearest MIDI note number. */
export function freqToMidi(freq, a4 = 440) {
  return 69 + 12 * Math.log2(freq / a4);
}

/** Offset in cents of `freq` from `refFreq`. Positive means sharp, negative means flat. */
export function centsOffset(freq, refFreq) {
  return 1200 * Math.log2(freq / refFreq);
}

/**
 * Describe a detected frequency for the tuner.
 * Returns the nearest note name (e.g. "A4"), and how far the frequency is from it in cents.
 */
export function noteFromFrequency(freq, a4 = 440) {
  const midi = Math.round(freqToMidi(freq, a4));
  const refFreq = midiToFreq(midi, a4);
  const name = NOTE_NAMES[((midi % 12) + 12) % 12] + (Math.floor(midi / 12) - 1);
  return { midi, name, cents: centsOffset(freq, refFreq) };
}

/**
 * French horn in F: the written pitch sounds a perfect fifth (7 semitones) lower.
 * Returns the sounding MIDI note for a written MIDI note.
 */
export function hornSoundingMidi(writtenMidi) {
  return writtenMidi - 7;
}

/**
 * Judge when a played note started, compared with the metronome.
 *
 * @param {number} onsetSec   time the note started, in seconds
 * @param {number} bpm        metronome tempo
 * @param {number} toleranceMs  how far from the beat still counts as "on"
 * @param {number} startSec   time of beat 0 (the first click)
 * @returns {{beatTime: number, deviationMs: number, verdict: "on"|"early"|"late"}}
 */
export function judgeOnset(onsetSec, bpm, toleranceMs, startSec = 0) {
  const beatPeriod = 60 / bpm;
  const beatIndex = Math.round((onsetSec - startSec) / beatPeriod);
  const beatTime = startSec + beatIndex * beatPeriod;
  const deviationMs = (onsetSec - beatTime) * 1000;

  let verdict;
  if (Math.abs(deviationMs) <= toleranceMs) verdict = "on";
  else if (deviationMs < 0) verdict = "early";
  else verdict = "late";

  return { beatTime, deviationMs, verdict };
}
