import React from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';
import { getNoteIndex } from '../../engine/Note';

// Standard Tuning: High E (top) to Low E (bottom)
// Indices: 0=E4, 1=B3, 2=G3, 3=D3, 4=A2, 5=E2
const STRING_TUNING = [
    { name: 'E', offset: 4 },  // High E
    { name: 'B', offset: 11 }, // B
    { name: 'G', offset: 7 },  // G
    { name: 'D', offset: 2 },  // D
    { name: 'A', offset: 9 },  // A
    { name: 'E', offset: 4 },  // Low E
];

const MARKERS = [3, 5, 7, 9, 12, 15, 17, 19, 21, 24];
const FRET_COUNT = 15;

export default function Fretboard({ scaleData }) {
    if (!scaleData || !scaleData.notes.length) return null;

    // Set for O(1) lookup of scale notes
    const scaleIndices = new Set(
        scaleData.notes.map(n => getNoteIndex(n))
    );

    const rootIndex = getNoteIndex(scaleData.root);

    const getNoteAtPosition = (stringOffset, fret) => (stringOffset + fret) % 12;

    const getNoteName = (noteIndex) => {
        return scaleData.notes.find(n => getNoteIndex(n) === noteIndex);
    };

    return (
        <div className="w-full overflow-x-auto pb-8 custom-scrollbar">
            <h2 className="text-sm font-medium text-zinc-400 mb-4 uppercase tracking-wider sticky left-0">
                Fretboard View
            </h2>

            {/* Container */}
            <div className="min-w-[880px] h-[320px] bg-[#1a1a1a] rounded-xl border border-zinc-800 relative select-none shadow-2xl overflow-hidden mx-1">

                {/* --- Layer 1: Frets (Vertical Lines) --- */}
                <div className="absolute inset-0 flex pl-[3rem]">
                    {/* Nut (Thicker border) */}
                    <div className="w-12 h-full border-r-4 border-zinc-600/50 flex-shrink-0 bg-[#151515]" />

                    {/* Fret Lines */}
                    {[...Array(FRET_COUNT)].map((_, i) => (
                        <div key={i} className="flex-1 border-r border-zinc-700/80 h-full relative group">
                            {/* Fret Number */}
                            <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] text-zinc-600 font-mono opacity-0 group-hover:opacity-100 transition-opacity">
                                {i + 1}
                            </span>
                        </div>
                    ))}
                    {/* Spacer for proper flex calculation */}
                    <div className="w-4 flex-shrink-0" />
                </div>

                {/* --- Layer 2: Strings (Horizontal Lines) --- */}
                <div className="absolute inset-y-0 left-0 right-0 flex flex-col justify-between py-10 pl-[3rem] pointer-events-none">
                    {STRING_TUNING.map((string, sIndex) => (
                        <div key={sIndex} className="relative w-full">
                            {/* The String Line */}
                            <div
                                className="w-full bg-zinc-500 shadow-sm"
                                style={{ height: `${sIndex * 0.5 + 1}px`, opacity: 0.7 }}
                            />
                        </div>
                    ))}
                </div>

                {/* --- Layer 3: Fret Markers (Dots) --- */}
                {/* Positioned centered vertically (between G and D strings, i.e., center of board) */}
                <div className="absolute inset-0 pl-[3rem] top-1/2 -translate-y-1/2 h-0 flex pointer-events-none">
                    <div className="w-12 flex-shrink-0" /> {/* Skip Nut */}

                    {[...Array(FRET_COUNT)].map((_, i) => {
                        const fretNum = i + 1;
                        if (!MARKERS.includes(fretNum)) return <div key={i} className="flex-1" />;

                        return (
                            <div key={i} className="flex-1 relative flex items-center justify-center">
                                {fretNum === 12 ? (
                                    // Double Dot
                                    <div className="flex flex-col gap-8 transform">
                                        {/* Gap 8 puts them roughly on the strings above/below center? 
                                   Actually user asked for "between D and G".
                                   Center is exactly between D and G.
                                   So 12th fret commonly has 2 dots: one slightly up, one down? 
                                   Or just 2 side by side? Usually distinct.
                                   Let's put them straddling the center line.
                                */}
                                        <div className="w-3 h-3 bg-zinc-800 rounded-full translate-y-[-15px]" />
                                        <div className="w-3 h-3 bg-zinc-800 rounded-full translate-y-[15px]" />
                                    </div>
                                ) : (
                                    // Single Dot (Centered)
                                    <div className="w-3 h-3 bg-zinc-800 rounded-full" />
                                )}
                            </div>
                        );
                    })}
                    <div className="w-4 flex-shrink-0" />
                </div>

                {/* --- Layer 4: Interactive/Visual Notes --- */}
                <div className="absolute inset-0 flex flex-col justify-between py-10 pl-[3rem]">
                    {STRING_TUNING.map((string, sIndex) => (
                        <div key={sIndex} className="relative w-full h-[2px] flex items-center">
                            {/* String Label (Absolute left) */}
                            <span className="absolute -left-[2.5rem] w-8 text-right text-xs font-mono text-zinc-500">
                                {string.name}
                            </span>

                            {/* Open String Note (Nut) */}
                            <div className="w-12 flex-shrink-0 flex items-center justify-center">
                                {scaleIndices.has(string.offset) && (
                                    <motion.div
                                        initial={{ scale: 0 }} animate={{ scale: 1 }}
                                        className={clsx(
                                            "w-7 h-7 -ml-2 rounded-full flex items-center justify-center text-[10px] font-bold shadow-lg z-20 border border-zinc-900/50 cursor-default",
                                            string.offset === rootIndex
                                                ? "bg-indigo-500 text-white ring-2 ring-indigo-400/50"
                                                : "bg-zinc-200 text-zinc-900"
                                        )}
                                    >
                                        {string.offset === rootIndex ? 'R' : getNoteName(string.offset)}
                                    </motion.div>
                                )}
                            </div>

                            {/* Fret Notes */}
                            {[...Array(FRET_COUNT)].map((_, i) => {
                                const fretNum = i + 1;
                                const noteIndex = getNoteAtPosition(string.offset, fretNum);
                                const isNoteInScale = scaleIndices.has(noteIndex);
                                const isRoot = noteIndex === rootIndex;

                                return (
                                    <div key={i} className="flex-1 flex items-center justify-center">
                                        {isNoteInScale && (
                                            <motion.div
                                                initial={{ scale: 0 }}
                                                animate={{ scale: 1 }}
                                                transition={{ delay: i * 0.02 + sIndex * 0.05 }}
                                                className={clsx(
                                                    "w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold shadow-lg z-20 border border-zinc-900/50 cursor-pointer hover:scale-125 transition-transform",
                                                    isRoot
                                                        ? "bg-indigo-500 text-white ring-2 ring-indigo-400/50"
                                                        : "bg-zinc-200 text-zinc-900"
                                                )}
                                                title={`${getNoteName(noteIndex)} (Fret ${fretNum})`}
                                            >
                                                {getNoteName(noteIndex)}
                                            </motion.div>
                                        )}
                                    </div>
                                );
                            })}
                            <div className="w-4 flex-shrink-0" />
                        </div>
                    ))}
                </div>

                {/* Fret Numbers (Visual bottom row) */}
                <div className="absolute bottom-1 left-[3rem] right-0 flex pl-12 text-zinc-700 font-mono text-[10px] pointer-events-none">
                    {[...Array(FRET_COUNT)].map((_, i) => (
                        <div key={i} className="flex-1 text-center">{i + 1}</div>
                    ))}
                    <div className="w-4" />
                </div>

            </div>
        </div>
    );
}
