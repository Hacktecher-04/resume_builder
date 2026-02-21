"use client";
import { useEffect, useState } from "react";
import axios from "@/utils/axios";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, Trash2 } from "lucide-react";
import Link from "next/link";

export default function ReportDetail() {
  const { id } = useParams();
  const router = useRouter();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReport = async () => {
      try {
        const { data } = await axios.get(`/api/reports/reports/${id}`);
        setReport(data);
      } catch (error) {
        console.error("Error fetching report", error);
      } finally {
        setLoading(false);
      }
    };
    fetchReport();
  }, [id]);

  const handleDelete = async () => {
    try {
      await axios.delete(`/api/reports/reports/${id}`);
      router.push("/reports");
    } catch (error) {
      console.error("Error deleting report", error);
    }
  };

  if (loading)
    return (
      <motion.p
        className="mt-10 text-center text-gray-200"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        Loading...
      </motion.p>
    );

  if (!report) {
    return (
      <p className="mt-10 text-center text-red-500">
        Report not found.
      </p>
    );
  }

  return (
    <motion.div
      className="min-h-screen bg-black text-white px-4 sm:px-6 py-6 flex justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-3xl w-full">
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

        {/* Report Card */}
        <motion.div
          className="p-6 rounded-2xl bg-gray-900 border border-gray-800 shadow-lg hover:shadow-xl transition"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
        >
          <h1 className="text-2xl font-bold">{report.reportName}</h1>
          <p className="mt-4 text-gray-300">{report.reportDescription}</p>

          <p className="mt-4 text-gray-400">
            <span className="font-medium text-white">Status:</span>{" "}
            <span
              className={`${
                report.status === "completed"
                  ? "text-green-400"
                  : "text-yellow-400"
              }`}
            >
              {report.status}
            </span>
          </p>

          <p className="mt-4 text-gray-400">
            <span className="font-medium text-white">Created At:</span>{" "}
            {new Date(report.reportDate).toLocaleTimeString()}{" "}
            {new Date(report.reportDate).toLocaleDateString()}
          </p>

          {/* Delete Button */}
          <div className="flex justify-end mt-8">
            <motion.button
              onClick={handleDelete}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 bg-red-600 text-white px-5 py-2 rounded-xl shadow hover:bg-red-700 transition"
            >
              <Trash2 size={18} /> Delete Report
            </motion.button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}