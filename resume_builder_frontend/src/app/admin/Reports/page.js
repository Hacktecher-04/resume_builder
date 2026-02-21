"use client";
import { useEffect, useState } from "react";
import axios from "@/utils/axios";
import { getUser} from "@/utils/tokenRefresh"
 import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

export default function AdminReports() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const fetchReports = async () => {
    try {
      const { data } = await axios.get("/api/reports/reports", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
        },
      });
      setReports(data);
    } catch (error) {
      console.error("Error fetching reports", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/api/reports/reports/${id}`);
      setReports(reports.filter((r) => r._id !== id));
    } catch (error) {
      console.error("Error deleting report", error);
    }
  };

  useEffect(() => {
    getUser();
    fetchReports();
  }, []);

  if (loading) return <p className="text-center mt-10">Loading...</p>;

  return (
    <motion.div 
      className="max-w-5xl mx-auto p-6"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}
    >
      <h1 className="text-3xl font-bold mb-6">Admin Reports Dashboard</h1>
      {reports.length === 0 ? (
        <p>No reports available</p>
      ) : (
        <div className="grid gap-4">
          {reports.map((report) => (
            <motion.div
              key={report._id}
              className="p-5 rounded-2xl shadow-md border hover:shadow-lg transition bg-white"
              whileHover={{ scale: 1.01 }}
            >
              <h2 className="text-xl font-semibold">{report.reportName}</h2>
              <p className="text-gray-600">{report.reportDescription}</p>

              <div className="flex gap-4 mt-4">
                <button
                  onClick={() => router.push(`/admin/reports/${report._id}`)}
                  className="bg-yellow-500 text-white px-4 py-2 rounded-xl hover:bg-yellow-600 transition"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(report._id)}
                  className="bg-red-600 text-white px-4 py-2 rounded-xl hover:bg-red-700 transition"
                >
                  Delete
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
}
