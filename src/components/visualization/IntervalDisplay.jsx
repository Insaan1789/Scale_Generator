import React from 'react';
import { motion } from 'framer-motion';

export default function IntervalDisplay({ scaleData }) {
    if (!scaleData || !scaleData.formula || !scaleData.formula.length) return null;

    return (
        <div className="mb-8 hidden sm:block">
            <h2 className="text-sm font-medium text-zinc-400 mb-4 uppercase tracking-wider">
                Interval Structure
            </h2>

            <div className="flex w-full h-8 rounded-full overflow-hidden border border-zinc-800 bg-zinc-900/50">
                {scaleData.formula.map((step, index) => {
                    // Calculate width percentage based on step size (total is 12 usually for an octave)
                    // But scale might not be 12. Let's just use flex-grow based on step size.

                    return (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className={`relative flex items-center justify-center border-r border-zinc-900/20 last:border-none group overflow-hidden`}
                            style={{ flex: step }}
                        >
                            <div className={`absolute inset-0 opacity-40 ${step >= 2 ? 'bg-indigo-500' : 'bg-rose-500'}`} />
                            <span className="relative z-10 text-xs font-bold text-white drop-shadow-md">
                                {step === 2 ? 'W' : step === 1 ? 'H' : step === 1.5 ? '3s' : step}
                            </span>

                            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </motion.div>
                    );
                })}
            </div>
            <div className="flex justify-between w-full mt-2 px-1">
                <span className="text-[10px] text-zinc-600">Root</span>
                <span className="text-[10px] text-zinc-600">Octave</span>
            </div>
        </div>
    );
}
