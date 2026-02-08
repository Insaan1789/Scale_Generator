export const NOTES_SHARP = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
export const NOTES_FLAT = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];

export const NOTE_REGEX = /^([A-G])(#|b)?$/;

export function parseNote(noteStr) {
  const match = noteStr.match(NOTE_REGEX);
  if (!match) return null;
  return {
    name: match[1].toUpperCase(),
    accidental: match[2] || '',
    fullName: match[1].toUpperCase() + (match[2] || '')
  };
}

export function getNoteIndex(noteStr) {
  const note = parseNote(noteStr);
  if (!note) return -1;
  
  // Try to find in Sharps first
  let idx = NOTES_SHARP.indexOf(note.fullName);
  if (idx !== -1) return idx;
  
  // Try Flats
  return NOTES_FLAT.indexOf(note.fullName);
}

export function getNoteAt(index, useSharps = true) {
  const normalizedIndex = (index % 12 + 12) % 12; // Handle negative indices correctly
  return useSharps ? NOTES_SHARP[normalizedIndex] : NOTES_FLAT[normalizedIndex];
}

export function isSharpScale(root) {
  // A heuristic to determine if we should use sharps or flats for a given root
  // This can be expanded. Generally:
  // Sharps: G, D, A, E, B, F#
  // Flats: F, Bb, Eb, Ab, Db, Gb/F#
  // C is neutral
  const sharpRoots = ['G', 'D', 'A', 'E', 'B', 'F#', 'C#'];
  const flatRoots = ['F', 'Bb', 'Eb', 'Ab', 'Db', 'Gb', 'Cb'];
  
  if (sharpRoots.includes(root)) return true;
  if (flatRoots.includes(root)) return false;
  return true; // Default to sharps for others or C
}
