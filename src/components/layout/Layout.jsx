import React from 'react';
import { motion } from 'framer-motion';

export default function Layout({ children }) {
    return (
        <div className="min-h-screen w-full bg-zinc-950 text-white overflow-x-hidden selection:bg-indigo-500/30">
            {/* Background Gradients */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-900/20 rounded-full blur-3xl opacity-50 animate-pulse" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-violet-900/20 rounded-full blur-3xl opacity-50 animate-pulse delay-1000" />
            </div>

            <motion.main
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
            >
                <header className="mb-12 text-center">
                    <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-2 bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                        SCALE LAB
                    </h1>
                    <p className="text-zinc-400 text-sm sm:text-base font-medium tracking-wide uppercase">
                        Intelligent Scale Generator
                    </p>
                </header>

                {children}
            </motion.main>
        </div>
    );
}
