import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';
import { ChevronDown, Search } from 'lucide-react';
import { SCALE_PRESETS } from '../../engine/Presets';

export default function ScaleTypeSelect({ selectedScale, onSelect, customFormula, onCustomChange }) {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    // Close dropdown when clicking outside (simple implementation for now)
    useEffect(() => {
        const handleClick = () => setIsOpen(false);
        if (isOpen) window.addEventListener('click', handleClick);
        return () => window.removeEventListener('click', handleClick);
    }, [isOpen]);

    const filteredPresets = SCALE_PRESETS.filter(scale =>
        scale.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="mb-8 relative z-20" onClick={(e) => e.stopPropagation()}>
            <label className="block text-sm font-medium text-zinc-400 mb-3 uppercase tracking-wider">
                Scale Type
            </label>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Preset Selector */}
                <div className="relative">
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="w-full bg-zinc-900/50 border border-zinc-800 rounded-xl px-4 py-3 flex items-center justify-between hover:border-zinc-600 hover:bg-zinc-800 transition-all text-left"
                    >
                        <span className={clsx("font-medium", selectedScale ? "text-white" : "text-zinc-500")}>
                            {selectedScale ? selectedScale.name : "Select a scale..."}
                        </span>
                        <ChevronDown className={clsx("w-5 h-5 text-zinc-400 transition-transform", isOpen && "rotate-180")} />
                    </button>

                    <AnimatePresence>
                        {isOpen && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 10 }}
                                className="absolute top-full left-0 right-0 mt-2 bg-zinc-900 border border-zinc-700 rounded-xl shadow-2xl z-50 max-h-60 overflow-hidden flex flex-col"
                            >
                                <div className="p-2 border-b border-zinc-800">
                                    <div className="flex items-center px-2 bg-zinc-950 rounded-lg">
                                        <Search className="w-4 h-4 text-zinc-500 mr-2" />
                                        <input
                                            type="text"
                                            placeholder="Search scales..."
                                            className="w-full bg-transparent border-none focus:ring-0 text-sm py-2 text-white placeholder-zinc-600"
                                            value={searchTerm}
                                            onChange={(e) => setSearchTerm(e.target.value)}
                                            autoFocus
                                        />
                                    </div>
                                </div>

                                <div className="overflow-y-auto flex-1 p-1">
                                    {filteredPresets.map((scale) => (
                                        <button
                                            key={scale.name}
                                            onClick={() => {
                                                onSelect(scale);
                                                setIsOpen(false);
                                            }}
                                            className={clsx(
                                                "w-full text-left px-3 py-2 rounded-lg text-sm transition-colors flex items-center justify-between group",
                                                selectedScale?.name === scale.name
                                                    ? "bg-indigo-600 text-white"
                                                    : "text-zinc-300 hover:bg-zinc-800"
                                            )}
                                        >
                                            <span className="font-medium">{scale.name}</span>
                                            <span className={clsx("text-xs opacity-50 group-hover:opacity-100", selectedScale?.name === scale.name ? "text-indigo-200" : "text-zinc-500")}>
                                                {scale.formula}
                                            </span>
                                        </button>
                                    ))}
                                    {filteredPresets.length === 0 && (
                                        <div className="p-4 text-center text-zinc-500 text-sm">
                                            No scales found
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Custom Formula Input */}
                <div className="relative">
                    <input
                        type="text"
                        placeholder="Formula (e.g. 2 2 1 2 or 1 b3 5)"
                        value={customFormula}
                        onChange={(e) => onCustomChange(e.target.value)}
                        className="w-full bg-zinc-900/50 border border-zinc-800 rounded-xl px-4 py-3 text-white placeholder-zinc-600 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all font-mono text-sm"
                    />
                    <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
                        <span className="text-xs text-zinc-600 font-mono hidden sm:inline">Steps or Degrees</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
