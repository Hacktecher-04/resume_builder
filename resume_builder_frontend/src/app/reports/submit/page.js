"use client";
import { useState } from "react";
import axios from "@/utils/axios";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, Send } from "lucide-react";
import Link from "next/link";

export default function SubmitReport() {
  const router = useRouter();
  const [form, setForm] = useState({ title: "", description: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("/api/reports/reports", form);
      router.push("/reports");
    } catch (error) {
      console.error("Error submitting report", error);
    }
  };

  return (
    <motion.div
      className="min-h-screen bg-black text-white flex items-center justify-center px-4 py-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="w-full max-w-xl">
        {/* Back button */}
        <Link href="/reports" passHref>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-900 text-white shadow hover:bg-gray-800 transition mb-6"
          >
            <ArrowLeft size={18} /> Back
          </motion.button>
        </Link>

        {/* Card */}
        <motion.div
          className="p-6 rounded-2xl bg-gray-900 border border-gray-800 shadow-lg"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
        >
          <h1 className="text-2xl font-bold mb-6 text-center">Submit Report</h1>

          <form onSubmit={handleSubmit} className="grid gap-4">
            <input
              name="title"
              placeholder="Title"
              value={form.title}
              onChange={handleChange}
              className="p-3 rounded-xl bg-black border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white transition"
              required
            />
            <textarea
              name="description"
              placeholder="Description"
              value={form.description}
              onChange={handleChange}
              rows={5}
              className="p-3 rounded-xl bg-black border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white transition resize-none"
              required
            />
            <motion.button
              type="submit"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center justify-center gap-2 bg-white text-black font-medium px-6 py-3 rounded-xl shadow hover:bg-gray-200 transition"
            >
              <Send size={18} /> Submit Report
            </motion.button>
          </form>
        </motion.div>
      </div>
    </motion.div>
  );
}
