"use client";
const map = {
    approved: "bg-green-100 text-green-700 border-green-200",
    rejected: "bg-red-100 text-red-700 border-red-200",
    pending: "bg-amber-100 text-amber-700 border-amber-200"
};
export default function Badge({ children, variant }) {
    const cls = map[variant] || "bg-gray-100 text-gray-700 border-gray-200";
    return <span className={`inline-flex items-center px-2 py-1 text-xs rounded-full border ${cls}`}>{children}</span>;
}