import React from 'react';
import { motion } from 'framer-motion';

export default function ScaleDisplay({ scaleData }) {
    if (!scaleData || !scaleData.notes.length) return null;

    return (
        <div className="mb-8">
            <h2 className="text-sm font-medium text-zinc-400 mb-4 uppercase tracking-wider text-center sm:text-left">
                Scale Notes
            </h2>

            <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 sm:p-8 relative overflow-hidden">
                {/* Glow effect behind */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[50%] bg-indigo-500/10 blur-[50px] rounded-full pointer-events-none" />

                <div className="flex flex-wrap justify-center sm:justify-between items-center gap-4 relative z-10">
                    {scaleData.notes.map((note, index) => (
                        <motion.div
                            key={`${note}-${index}`}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.05 }}
                            className="flex flex-col items-center group relative"
                        >
                            {/* Note Bubble */}
                            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-gradient-to-br from-zinc-800 to-zinc-900 border border-zinc-700 shadow-xl flex items-center justify-center mb-2 group-hover:border-indigo-500/50 group-hover:from-zinc-800 group-hover:to-indigo-900/20 transition-all duration-300">
                                <span className="text-xl sm:text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-zinc-400 group-hover:to-white">
                                    {note}
                                </span>
                            </div>

                            {/* Interval / Degree - simplified for now */}
                            <span className="text-xs text-zinc-500 font-mono">
                                {index === 0 ? 'R' : index + 1}
                            </span>

                            {/* Connector Line (except for last) */}
                            {index < scaleData.notes.length - 1 && (
                                <div className="hidden sm:block absolute top-[28px] -right-[50%] w-full h-[2px] bg-zinc-800 -z-10" />
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
