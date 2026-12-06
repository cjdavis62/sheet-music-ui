import { test } from "node:test";
import assert from "node:assert/strict";
import {
  midiToFreq,
  freqToMidi,
  centsOffset,
  noteFromFrequency,
  hornSoundingMidi,
  judgeOnset,
} from "../web/js/logic.js";

const close = (actual, expected, eps = 1e-6) =>
  assert.ok(Math.abs(actual - expected) < eps, `expected ${expected}, got ${actual}`);

test("midiToFreq: A4 is 440 Hz and an octave doubles the frequency", () => {
  close(midiToFreq(69), 440);
  close(midiToFreq(81), 880);
  close(midiToFreq(57), 220);
});

test("freqToMidi reverses midiToFreq", () => {
  close(freqToMidi(440), 69);
  close(freqToMidi(midiToFreq(60)), 60);
});

test("centsOffset: a semitone is 100 cents and an octave is 1200", () => {
  close(centsOffset(466.1637615, 440), 100, 1e-3);
  close(centsOffset(880, 440), 1200);
  close(centsOffset(440, 440), 0);
});

test("centsOffset: sharp is positive, flat is negative", () => {
  assert.ok(centsOffset(445, 440) > 0);
  assert.ok(centsOffset(435, 440) < 0);
});

test("noteFromFrequency names the nearest note and reports cents off", () => {
  const sharpA = noteFromFrequency(445, 440);
  assert.equal(sharpA.name, "A4");
  assert.ok(sharpA.cents > 0 && sharpA.cents < 25, `cents was ${sharpA.cents}`);

  const flatC = noteFromFrequency(255, 440); // C4 is about 261.6 Hz, so this is flat
  assert.equal(flatC.name, "C4");
  assert.ok(flatC.cents < 0);
});

test("noteFromFrequency uses sharp names and octave numbers correctly", () => {
  assert.equal(noteFromFrequency(midiToFreq(61)).name, "C#4");
  assert.equal(noteFromFrequency(midiToFreq(60)).name, "C4");
  assert.equal(noteFromFrequency(midiToFreq(21)).name, "A0");
});

test("hornSoundingMidi: written F4 sounds as Bb3 (a perfect fifth lower)", () => {
  // F4 is MIDI 65, Bb3 is MIDI 58.
  assert.equal(hornSoundingMidi(65), 58);
});

test("judgeOnset: on the beat within tolerance", () => {
  const r = judgeOnset(1.01, 60, 30); // 60 bpm, beat at 1.0 s, 10 ms late
  assert.equal(r.verdict, "on");
  close(r.beatTime, 1.0);
  close(r.deviationMs, 10, 1e-6);
});

test("judgeOnset: late and early outside tolerance", () => {
  assert.equal(judgeOnset(1.1, 60, 30).verdict, "late");
  assert.equal(judgeOnset(0.9, 60, 30).verdict, "early");
});

test("judgeOnset: uses the nearest beat, including off-beat notes", () => {
  // 120 bpm, beat period 0.5 s. An onset at 0.74 s is 0.24 s from the 0.5 s beat
  // and 0.26 s from the 1.0 s beat, so the nearest beat is 0.5 s.
  const r = judgeOnset(0.74, 120, 30);
  close(r.beatTime, 0.5);
  assert.equal(r.verdict, "late");
});

test("judgeOnset: respects a start offset", () => {
  // Beat 0 is at 2.0 s. At 60 bpm, the beat at 3.0 s is exactly on time.
  const r = judgeOnset(3.0, 60, 10, 2.0);
  assert.equal(r.verdict, "on");
  close(r.beatTime, 3.0);
});
