# Decisions

A running log of design decisions. Add new entries at the bottom with a date. Don't delete old entries. If a decision changes, add a new entry that supersedes it.

## 2026-12-06: Score format is MusicXML

Scores are stored as MusicXML so the app can work with individual notes (highlighting, fingering marks, accidental checks, transposition). PDFs and images are displayed as pictures only.

Alternatives considered: displaying PDFs only (rejected, no note-level features), building an in-house OMR converter (rejected, too much effort relative to using existing tools).

## 2026-12-06: Score sources and intake

Expected sources: open-source libraries (already MusicXML or MuseScore files), web-pasted PDFs, and phone photos of paper parts. A planned intake script in `inbox/` will sort each input by type and send it to the right conversion path, then validate the result. Conversion tools (Audiveris, MuseScore) will be evaluated on real samples before building the intake script. Not started.

## 2026-12-06: Scope is single-line parts

Most scores are single-line parts for one instrument, with occasional duets. Duets need the intake script to record part count and which part is which.

## 2026-12-06: Horn transposition

French horn parts are written in F and sound a perfect fifth lower. The app shows written pitch. The tuner compares against sounding pitch, which is written pitch minus 7 semitones. Implemented in `web/js/logic.js` as `hornSoundingMidi`.

## 2026-12-06: Tempo feedback judges against the metronome

For the first version, each played note is judged against the nearest metronome beat, not against the score's rhythm. The feedback shows early or late, not only on or off. The tolerance is adjustable. Judging against the score's rhythm (allowing rubato and phrasing) is a possible later feature.

## 2026-12-06: Layout

Three panels. Left: collapsible file explorer and settings. Center: score with a playhead and auto-scroll. Right: collapsible tuner and tempo feedback. Metronome and play controls go in a toolbar, since they are used during play.

## 2026-12-06: Tuner display

Cents meter with a needle. Blue for flat, red for sharp, paired with a direction arrow so the meaning doesn't depend on color alone (colorblind-friendly).

## 2026-12-06: Keyboard shortcuts

Space starts and stops. Arrow keys move between measures. Keyboard use matters because the user won't have free hands to use the mouse while playing.
