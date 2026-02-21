"use client";
export default function Textarea({ className="", ...props }){
return <textarea className={`w-full border rounded-xl px-3 py-2 outline-none focus:ring-2 focus:ring-black/10 ${className}`} {...props}/>;
}