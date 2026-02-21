"use client";
import { motion, AnimatePresence } from "framer-motion";
import Button from "./Button";


export default function Modal({ open, onClose, title, children }) {
    return (
        <AnimatePresence>
            {open && (
                <motion.div className="fixed inset-0 z-50 grid place-items-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <div className="absolute inset-0 bg-black/30" onClick={onClose} />
                    <motion.div initial={{ scale: 0.96, opacity: 0, y: 10 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.98, opacity: 0, y: 10 }} className="relative bg-white w-full max-w-lg mx-auto rounded-2xl shadow-xl border p-5">
                        <div className="flex items-center justify-between mb-3">
                            <h3 className="text-lg font-semibold">{title}</h3>
                            <Button variant="ghost" onClick={onClose}>×</Button>
                        </div>
                        {children}
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}