# Music Theory for Guitar

A Vue app for seeing music theory on the guitar neck: where a chord's notes fall, how triads and scales are shaped on each string set, and how chords are built from intervals. I built it to learn theory and to find new chord voicings.

## What's in it

### Chord explorer

Pick a chord type and a root. The chord tones light up on the fretboard, one color per note.

![Chord explorer: A major 7th on the fretboard](images/interface.png)

### Chord formulas

Every chord type, shown as scale degrees, as the semitone steps between notes, and as a 12-note grid.

![Chord formulas table](images/chord-formulas.png)

### Triads

Major triad shapes on each group of three strings, sorted by which string the root is on.

![Triad shapes by string set](images/triads.png)

### Pentatonic scales

The five pentatonic positions. The top row marks the roots; the bottom row colors every scale degree.

![Five pentatonic positions](images/pentatonics.png)

### Diatonic arpeggios

The seventh-chord arpeggio for each degree of the major scale. Moving the blue note gives the related chord from harmonic (H) or melodic (M) minor.

![Diatonic seventh arpeggios](images/arpeggios.png)

The app also has shell voicings, seventh-chord shapes and the modes of the major scale.

## Running it

```
yarn install
yarn serve
```

`possibleChords.js` is a standalone script that lists every possible chord with a given number of notes. Set the note count in the `getAllChords(...)` call at the bottom, then run `node possibleChords.js`.
