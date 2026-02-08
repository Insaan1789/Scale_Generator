import { getNoteIndex, getNoteAt, isSharpScale } from './Note';

const DEGREE_REGEX = /^([1-9])([#b]*)$/;
const DEGREE_TO_SEMITONES = {
    '1': 0,
    '2': 2,
    '3': 4,
    '4': 5,
    '5': 7,
    '6': 9,
    '7': 11,
    '8': 12,
    '9': 14,
    '10': 16,
    '11': 17,
    '12': 19,
    '13': 21
};

function parseDegreeFormula(tokens) {
    // Convert tokens like ["1", "b3", "5"] or ["1", "3b", "5"] to semitone intervals from root
    const intervals = [];

    for (let token of tokens) {
        // Handle both "b3" and "3b" formats
        let degreeChar, accidentalStr;

        // Check if number is first (1, 3b, 5#)
        const matchSuffix = token.match(/^(\d+)([#b]*)$/);
        if (matchSuffix) {
            degreeChar = matchSuffix[1];
            accidentalStr = matchSuffix[2];
        } else {
            // Check if number is last (b3, #4)
            const matchPrefix = token.match(/^([#b]*)(\d+)$/);
            if (matchPrefix) {
                accidentalStr = matchPrefix[1];
                degreeChar = matchPrefix[2];
            } else {
                return null; // Invalid token format for degree
            }
        }

        let baseSemitones = DEGREE_TO_SEMITONES[degreeChar];
        if (baseSemitones === undefined) return null;

        let adjustment = 0;
        for (let char of accidentalStr) {
            if (char === 'b') adjustment -= 1;
            if (char === '#') adjustment += 1;
        }

        intervals.push(baseSemitones + adjustment);
    }

    // Sort intervals just in case
    intervals.sort((a, b) => a - b);

    // Convert absolute intervals to relative steps
    // e.g., 0, 4, 7 -> 4, 3 (steps)
    const steps = [];
    // Ensure we start from 0 if not present, but formula usually includes it.
    // If first note is not root (0), we calculate step from 0.
    let previous = 0;

    for (let semitones of intervals) {
        if (semitones === 0) continue; // Skip root itself
        steps.push(semitones - previous);
        previous = semitones;
    }

    return steps;
}

export function parseFormula(formulaStr) {
    if (!formulaStr) return [];

    const tokens = formulaStr.trim().split(/\s+/);

    // Check if we are dealing with a degree formula
    // Heuristic: contains numbers and maybe b/#, but NOT typical step numbers like 1, 2, 3 in a sequence that sums to ~12
    // Actually, "1 2 3" could be steps OR degrees.
    // Steps: 1 2 1 (H W H)
    // Degrees: 1 2 3 (Root, Maj2, Maj3)

    // User requirement: "1 2b 3 4#..."
    // If tokens contain 'b' or '#', it's likely degrees.
    // If tokens contain numbers > 4 (like 5, 6, 7), it's definitely degrees (steps are rarely > 4 semitones).
    // If tokens start with '1' and it's followed by something that looks like a degree...

    const isDegreeNotation = tokens.some(t => t.includes('b') || t.includes('#') || parseInt(t.replace(/\D/g, '')) > 4);

    if (isDegreeNotation) {
        const result = parseDegreeFormula(tokens);
        if (result) return result;
    }

    return tokens.map(token => {
        // Whole step
        if (token.toUpperCase() === 'W') return 2;
        // Half step
        if (token.toUpperCase() === 'H') return 1;
        // Step and a half
        const val = parseFloat(token);
        if (!isNaN(val)) return val;
        return 0;
    }).filter(step => step > 0);
}

export function generateScale(root, formula) {
    const startIdx = getNoteIndex(root);
    if (startIdx === -1) return [];

    const steps = typeof formula === 'string' ? parseFormula(formula) : formula;
    const useSharps = isSharpScale(root);

    const scaleNotes = [];
    let currentIdx = startIdx;

    // Add root
    scaleNotes.push(getNoteAt(currentIdx, useSharps));

    for (let step of steps) {
        currentIdx += step;
        scaleNotes.push(getNoteAt(currentIdx, useSharps));
    }

    // Note: The last note in the generated array depends on the formula. 
    // If the formula completes the octave (sums to 12), the last note is the root (octave up).
    // Usually we might want to exclude the octave repeat in some views, but nice to have for checks.

    return {
        root,
        notes: scaleNotes,
        formula: steps
    };
}
