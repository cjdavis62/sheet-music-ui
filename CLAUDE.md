# CLAUDE.md

Context for Claude Code sessions working on this repository. Read this first.

## What this project is

A local web app for practicing single-line instrumental parts. The primary users are a flute player and a French horn player. Target: run on the user's desktop via `python3 launch.py`.

## Decisions already made

See `docs/decisions.md` for the full log. Summary:

- **Score format:** MusicXML. Notes are stored as data so the app can highlight notes, place fingerings, and check accidentals. PDFs are displayed only as images and are not the primary format.
- **Score sources:** Open-source libraries (MusicXML or MuseScore files), web-pasted PDFs, and phone photos of paper parts. Photos need preprocessing before optical music recognition (OMR).
- **Scope of scores:** Mostly single-line parts, with occasional duets (two parts).
- **Horn:** Parts are written in F and sound a perfect fifth lower. Keep written pitch for display. The tuner compares against sounding pitch (written minus 7 semitones).
- **Tempo feedback:** Judge each played note against the metronome beat, not against the score's rhythm. Show early or late, not only on or off. Tolerance is adjustable.
- **Layout:** Three panels. Left: collapsible file explorer and settings. Center: score with playhead and auto-scroll. Right: collapsible tuner and tempo feedback. Metronome and play controls go in a toolbar.
- **Tuner colors:** Blue for flat, red for sharp, paired with a direction indicator so the meaning doesn't depend on color alone.
- **Not built yet:** OMR and the intake script in `inbox/`. Audio features.

## Conventions

- No build step and no npm dependencies for the app. Plain HTML, CSS, and ES modules, so it runs from `launch.py` with nothing installed.
- Keep pure logic in `web/js/logic.js` and cover it with tests in `tests/`. Audio and DOM code stays in `app.js`, which is harder to test automatically.
- Tests run with `node --test`.
- Keep score and annotation files out of git unless they are the user's own content. See `.gitignore`.

## What needs real hardware

These can't be verified without the user's microphone, speakers, and instruments. Test them on the desktop and do not claim they work from unit tests alone:

- Pitch detection accuracy on flute and horn recordings (especially horn's low register and pedal tones, where octave errors are common)
- Onset detection and tempo judging on live playing
- Metronome timing and latency
- Mic permission flow in the browser

## Next steps

1. Implement the metronome with the Web Audio API, using a lookahead scheduler.
2. Implement pitch detection (autocorrelation or Pitchy) and the cents meter.
3. Implement onset detection and tie it to `judgeOnset`.
4. Load a MusicXML file and render it (OpenSheetMusicDisplay or Verovio), replacing the placeholder.
5. Build the intake script for `inbox/`.
