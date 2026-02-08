export const SCALE_PRESETS = [
    { name: 'Major', formula: 'W W H W W W H' }, // 2 2 1 2 2 2 1
    { name: 'Natural Minor', formula: 'W H W W H W W' }, // 2 1 2 2 1 2 2
    { name: 'Harmonic Minor', formula: 'W H W W H 3 H' }, // 2 1 2 2 1 3 1
    { name: 'Melodic Minor', formula: 'W H W W W W H' }, // 2 1 2 2 2 2 1
    { name: 'Major Pentatonic', formula: 'W W 3 W 3' }, // 2 2 3 2 3
    { name: 'Minor Pentatonic', formula: '3 W W 3 W' }, // 3 2 2 3 2
    { name: 'Blues', formula: '3 2 1 1 3 2' }, // 1.5 1 0.5 0.5 1.5 1 -> wait. 3 semitones is m3.
    // Blues: 1, b3, 4, b5, 5, b7
    // Steps: 3, 2, 1, 1, 3, 2

    { name: 'Dorian', formula: 'W H W W W H W' },
    { name: 'Phrygian', formula: 'H W W W H W W' },
    { name: 'Lydian', formula: 'W W W H W W H' },
    { name: 'Mixolydian', formula: 'W W H W W H W' },
    { name: 'Locrian', formula: 'H W W H W W W' },
];

export const ROOT_NOTES = [
    'C', 'C#', 'Db', 'D', 'D#', 'Eb', 'E', 'F', 'F#', 'Gb', 'G', 'G#', 'Ab', 'A', 'A#', 'Bb', 'B'
];
