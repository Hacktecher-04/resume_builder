"use client";

import React, { useEffect, useState } from "react";
import axios from "@/utils/axios";
import ResumeList from "@/components/admin/ResumeList";
import { Loader2 } from "lucide-react";

export default function ResumesPage() {
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchResumes = async () => {
      try {
        const res = await axios.get("/api/user-resume/resumes");
        if (res.data.success) {
          setResumes(res.data.resumes);
        } else {
          setError(res.data.message);
        }
      } catch (err) {
        setError("Failed to fetch resumes");
      } finally {
        setLoading(false);
      }
    };

    fetchResumes();
  }, []);

  return (
    <div className="max-w-5xl mx-auto py-10 px-4">
      <h1 className="text-2xl font-bold mb-6 text-center">All User Resumes</h1>

      {loading ? (
        <div className="flex justify-center items-center py-20">
          <Loader2 className="animate-spin text-indigo-500" size={32} />
        </div>
      ) : error ? (
        <p className="text-red-500 text-center">{error}</p>
      ) : (
        <ResumeList resumes={resumes} />
      )}
    </div>
  );
}
