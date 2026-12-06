# Score App

A local practice app for single-line instrumental parts (currently aimed at flute and French horn). It shows a score, plays a metronome, checks tuning with the microphone, and judges whether played notes land on the beat.

## Status

Early scaffold. The layout, the pure logic functions, and the launcher exist. Audio features (metronome, tuner, onset detection) are not built yet.

## Layout

```
score-app/
  launch.py        Starts a local server on 127.0.0.1 and opens the browser
  web/             The front end (HTML, CSS, JavaScript)
    index.html     Three-panel layout: library, score, feedback
    js/logic.js    Pure functions: cents offset, tempo judging, horn transposition
    js/app.js      UI wiring (panel toggles, keyboard shortcuts)
  tests/           Unit tests for the pure logic
  scores/          MusicXML files used by the app
  annotations/     Saved notes, stored as JSON
  inbox/           Drop PDFs or photos here for the conversion step (planned)
  docs/            Design decisions and notes
```

## Running

Requires Python 3. No packages to install.

```
python3 launch.py
```

This starts the server on `http://127.0.0.1:8000` and opens your browser. Browsers allow microphone access on localhost, so the app should be served this way rather than by opening the HTML file directly.

## Tests

Requires Node.js 18 or later.

```
node --test
```

## Design decisions

See `docs/decisions.md`.
