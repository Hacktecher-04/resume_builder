import React from "react";
import ResumeCard from "./ResumeCard";

export default function ResumeList({ resumes }) {
  if (!resumes || resumes.length === 0) {
    return (
      <div className="text-center text-gray-500 py-10">
        No resumes found ❌
      </div>
    );
  }

  return (
    <div className="grid gap-6">
      {resumes.map((resume) => (
        <ResumeCard key={resume._id} resume={resume} />
      ))}
    </div>
  );
}