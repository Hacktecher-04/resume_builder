"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import axios from "@/utils/axios"
import { getUser } from "@/utils/tokenRefresh";
import Link from "next/link";

export default function AdminPage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  
  const routes = [
    { name: "Users", href: "/admin/users" },
    { name: "Resumes", href: "/admin/resumes" },
    { name: "Templates", href: "/admin/templates" },
    { name: "Reports", href: "/admin/reports" },
  ];

  useEffect(() => {
    getUser();
    const fetchDashboard = async () => {
      const accessToken = window.localStorage.getItem("accessToken")
      setLoading(true);
      try {
        const res = await axios.get("/api/admin/dashboard", {
          headers: {
            "Authorization": `Bearer ${accessToken}`
          },
          withCredentials: true
        })
        const { data } = await res;
        if (data.success) {
          setStats([
            { label: "Total Users", value: data.totalUsers, color: "bg-indigo-100 text-indigo-700" },
            { label: "Resumes", value: data.totalResumes, color: "bg-green-100 text-green-700" },
            { label: "Templates", value: data.totalTemplates, color: "bg-yellow-100 text-yellow-700" },
            { label: "Reports", value: data.totalReports, color: "bg-red-100 text-red-700" },
          ]);
        }
      } catch (err) {
        console.error("Error fetching dashboard:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
          className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full"
        />
      </div>
    );
  }

  return (
    <div>
      <motion.h1
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-extrabold text-gray-800 mb-6"
      >
        Dashboard Overview
      </motion.h1>

      {/* Stats Cards with Routes */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats?.map((s, i) => (
          <Link href={routes[i]?.href || "#"} key={i}>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              whileHover={{ scale: 1.05 }}
              className={`p-6 rounded-2xl shadow-md ${s.color} cursor-pointer`}
            >
              <h2 className="text-2xl font-bold">{s.value}</h2>
              <p className="text-sm">{s.label}</p>
            </motion.div>
          </Link>
        ))}
      </div>
    </div>
  );
}