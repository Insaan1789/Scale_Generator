import React from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';
import { ROOT_NOTES } from '../../engine/Presets';

export default function RootSelect({ value, onChange }) {
    return (
        <div className="mb-8">
            <label className="block text-sm font-medium text-zinc-400 mb-3 uppercase tracking-wider">
                Root Note
            </label>
            <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
                {ROOT_NOTES.map((note) => (
                    <motion.button
                        key={note}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onChange(note)}
                        className={clsx(
                            "w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center text-sm sm:text-base font-bold transition-all duration-200 border",
                            value === note
                                ? "bg-indigo-600 border-indigo-500 text-white shadow-[0_0_15px_rgba(79,70,229,0.5)]"
                                : "bg-zinc-900/50 border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-600 hover:bg-zinc-800"
                        )}
                    >
                        {note}
                    </motion.button>
                ))}
            </div>
        </div>
    );
}
