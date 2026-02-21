"use client";
export default function Input({ className = "", ...props }) {
    return <input className={`w-full border rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-black/10 ${className}`} {...props} />;
}