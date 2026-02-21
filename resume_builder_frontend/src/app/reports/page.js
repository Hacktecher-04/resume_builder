"use client";
import { useEffect, useState } from "react";
import axios from "@/utils/axios";
import { motion } from "framer-motion";
import { ArrowLeft, PlusCircle } from "lucide-react";
import Link from "next/link";

export default function ReportsPage() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchReports = async () => {
    try {
      const { data } = await axios.get("/api/reports/reports");
      setReports(data);
    } catch (error) {
      console.error("Error fetching reports", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  if (loading) {
    return (
      <motion.p
        className="text-center mt-10 text-gray-200"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        Loading...
      </motion.p>
    );
  }

  return (
    <motion.div
      className="min-h-screen bg-black text-white px-4 sm:px-6 py-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      {/* Header with Back + Submit */}
      <div className="flex items-center justify-between mb-6">
        <Link href="/" passHref>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-900 text-white shadow hover:bg-gray-800 transition"
          >
            <ArrowLeft size={18} /> Back
          </motion.button>
        </Link>

        <Link href="/reports/submit" passHref>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white text-black font-medium shadow hover:bg-gray-200 transition"
          >
            <PlusCircle size={18} /> Submit Report
          </motion.button>
        </Link>
      </div>

      {/* Title */}
      <motion.h1
        className="text-3xl font-bold mb-6 text-center sm:text-left"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        Reports
      </motion.h1>

      {/* Reports List */}
      {reports.length === 0 ? (
        <p className="text-center text-gray-400">No reports found</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {reports.map((report, index) => (
            <motion.div
              key={report._id}
              className="p-5 rounded-2xl shadow-md border border-gray-800 bg-gray-900 hover:shadow-xl transition"
              whileHover={{ scale: 1.02 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <h2 className="text-lg font-semibold text-white">
                {report.reportName}
              </h2>
              <p className="mt-2 text-gray-400 text-sm">
                Status:{" "}
                <span
                  className={`font-medium ${
                    report.status === "completed"
                      ? "text-green-400"
                      : "text-yellow-400"
                  }`}
                >
                  {report.status}
                </span>
              </p>
              <Link
                href={`/reports/${report._id}`}
                className="text-sm mt-4 inline-block px-4 py-2 rounded-lg bg-white text-black font-medium hover:bg-gray-200 transition"
              >
                View Details
              </Link>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
}