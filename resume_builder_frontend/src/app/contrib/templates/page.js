// ---------- app/contrib/templates/page.jsx ----------
"use client";
import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import axios from "@/utils/axios";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Badge from "@/components/ui/Badge";
import { Trash2, Send, Loader2, Search } from "lucide-react";

export default function TemplateSubmissionPage() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [code, setCode] = useState("");
    const [q, setQ] = useState("");


    const filtered = useMemo(() => {
        const s = q.trim().toLowerCase();
        if (!s) return items;
        return items.filter(t => (t.username || "").toLowerCase().includes(s) || (t.templateCode || "").toLowerCase().includes(s));
    }, [q, items]);


    async function load() {
        try {
            setLoading(true);
            const { data } = await axios.get("/api/template-submission/get");
            setItems(Array.isArray(data) ? data : data?.templates || []);
        } finally { setLoading(false); }
    }
    useEffect(() => { load(); }, []);


    async function submit() {
        if (!code.trim()) return;
        try {
            await axios.post("/api/template-submission/submit", { templateCode: code });
            setCode("");
            await load();
        } catch (e) { console.error(e); }
    }


    async function remove(id) {
        try {
            await axios.delete(`/api/template-submission/template/${id}`);
            setItems(prev => prev.filter(x => x._id !== id));
        } catch (e) { console.error(e); }
    }


    return (
        <section className="space-y-6">
            <motion.h1 initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-2xl font-bold">Contributors • Template Submission</motion.h1>


            <div className="bg-white rounded-2xl border shadow p-4 space-y-3">
                <div className="flex items-center justify-between gap-3">
                    <h2 className="font-semibold">Submit New Template</h2>
                    <Badge>JS only</Badge>
                </div>
                <Textarea value={code} onChange={e => setCode(e.target.value)} placeholder="Paste your template code here..." rows={10} />
                <div className="flex items-center gap-2">
                    <Button onClick={submit}><Send className="w-4 h-4 mr-2" />Submit</Button>
                    <div className="ml-auto flex items-center gap-2">
                        <Input placeholder="Search your templates..." value={q} onChange={e => setQ(e.target.value)} className="max-w-xs" />
                        <Button variant="outline"><Search className="w-4 h-4" /></Button>
                    </div>
                </div>
            </div>


            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
                {loading && <SkeletonCards />}
                {!loading && filtered.length === 0 && <Empty />}
                <AnimatePresence>
                    {!loading && filtered.map((t, i) => (
                        <motion.div key={t._id} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} transition={{ delay: i * 0.03 }} className="bg-white rounded-2xl p-4 shadow border">
                            <div className="flex items-center justify-between">
                                <div>
                                    <h3 className="font-semibold">{t.username || "You"}</h3>
                                    <p className="text-xs text-gray-500">{new Date(t.createdAt).toLocaleString()}</p>
                                </div>
                                <Badge variant={t.status || "pending"}>{t.status || "pending"}</Badge>
                            </div>
                            <pre className="mt-3 bg-gray-50 p-3 rounded-xl text-sm overflow-auto max-h-40">{(t.templateCode || "").slice(0, 600)}{(t.templateCode || "").length > 600 ? "\n..." : ""}</pre>
                            <div className="mt-3 flex justify-end">
                                <Button variant="danger" onClick={() => remove(t._id)}><Trash2 className="w-4 h-4 mr-2" />Delete</Button>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </section>
    );
}


function Empty() {
    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="col-span-full text-center text-gray-500 py-10">
            Nothing here yet.
        </motion.div>
    );
}
function SkeletonCards() {
    return (
        <div className="col-span-full grid md:grid-cols-2 xl:grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, i) => (
                <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }} className="h-48 bg-gray-100 rounded-2xl animate-pulse" />
            ))}
        </div>
    );
}