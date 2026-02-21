"use client";
import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "@/utils/axios";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Badge from "@/components/ui/Badge";
import { Check, X, Search, Loader2 } from "lucide-react";


export default function AdminTemplateReview() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [q, setQ] = useState("");


    const filtered = useMemo(() => {
        const s = q.trim().toLowerCase();
        if (!s) return items;
        return items.filter(t => (t.username || "").toLowerCase().includes(s) || (t.templateCode || "").toLowerCase().includes(s));
    }, [q, items]);


    async function load() {
        try {
            setLoading(true);
            const { data } = await axios.get("/api/template-submission/template");
            setItems(Array.isArray(data) ? data : data?.templates || []);
        } finally { setLoading(false); }
    }
    useEffect(() => { load(); }, []);


    async function updateStatus(templateId, updatedStatus) {
        await axios.put(`/api/template-submission/template/${templateId}`, { updatedStatus });
        setItems(prev => prev.map(x => x._id === templateId ? { ...x, status: updatedStatus } : x));
    }
    return (
        <section className="space-y-6">
            <motion.h1 initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-2xl font-bold">Admin • Template Review</motion.h1>
            <div className="flex items-center gap-2">
                <Input placeholder="Search templates" value={q} onChange={e => setQ(e.target.value)} className="max-w-md" />
                <Button variant="outline"><Search className="w-4 h-4" /></Button>
            </div>


            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
                {loading && <SkeletonCards />}
                {!loading && filtered.length === 0 && <Empty text="No submissions" />}
                <AnimatePresence>
                    {!loading && filtered.map((t, i) => (
                        <motion.div key={t._id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }} className="bg-white rounded-2xl p-4 shadow border">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h3 className="font-semibold">{t.username}</h3>
                                    <p className="text-xs text-gray-500">{new Date(t.createdAt).toLocaleString()}</p>
                                </div>
                                <Badge variant={t.status || "pending"}>{t.status || "pending"}</Badge>
                            </div>
                            <pre className="mt-3 bg-gray-50 p-3 rounded-xl text-sm overflow-auto max-h-40">{(t.templateCode || "").slice(0, 600)}{(t.templateCode || "").length > 600 ? "\n..." : ""}</pre>
                            <div className="mt-3 flex gap-2 justify-end">
                                <Button variant="success" onClick={() => updateStatus(t._id, "approved")}><Check className="w-4 h-4 mr-2" />Approve</Button>
                                <Button variant="danger" onClick={() => updateStatus(t._id, "rejected")}><X className="w-4 h-4 mr-2" />Reject</Button>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </section>
    );
}

function Empty({ text }) { return <div className="text-center text-gray-500 py-10 col-span-full">{text}</div>; }
function SkeletonCards() {
    return (
        <div className="col-span-full grid md:grid-cols-2 xl:grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (<div key={i} className="h-48 bg-gray-100 rounded-2xl animate-pulse" />))}
        </div>
    );
}