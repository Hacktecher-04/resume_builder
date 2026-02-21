"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import axios from "@/utils/axios";

export default function EditReport() {
  const { id } = useParams();
  const router = useRouter();
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);

  // Fetch existing report data
  useEffect(() => {
    const fetchReport = async () => {
      try {
        const { data } = await axios.get(`/api/reports/reports/${id}`);
        setStatus(data.status || ""); // set current status from DB
      } catch (error) {
        console.error("Error fetching report", error);
      } finally {
        setLoading(false);
      }
    };
    fetchReport();
  }, [id]);

  // Handle update
  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`/api/reports/reports/${id}`, { status });
      router.push("/admin/reports");
    } catch (error) {
      console.error("Error updating report", error);
    }
  };

  if (loading) return <p className="mt-10 text-center">Loading...</p>;

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Edit Report</h1>
      <form onSubmit={handleUpdate} className="grid gap-4">
        <select
          name="status"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="p-3 border rounded-xl"
        >
          <option value="">Select Status</option>
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="resolved">Resolved</option>
        </select>
        <button
          type="submit"
          className="bg-green-600 text-white px-6 py-2 rounded-xl hover:bg-green-700 transition"
        >
          Update Report
        </button>
      </form>
    </div>
  );
}