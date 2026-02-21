import React from "react";
import UserAvatar from "./UserAvatar";
import { Calendar, FileText, User } from "lucide-react";

export default function ResumeCard({ resume }) {
  return (
    <div className="bg-white shadow-md rounded-2xl p-5 flex items-start gap-4 hover:shadow-xl transition-all duration-300">
      <UserAvatar profilePicture={resume.profilePicture} name={resume.holderName} />

      <div className="flex-1">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-semibold">{resume.holderName}</h2>
          <span
            className={`px-3 py-1 rounded-full text-sm ${
              resume.status === "active"
                ? "bg-green-100 text-green-600"
                : "bg-gray-200 text-gray-600"
            }`}
          >
            {resume.status}
          </span>
        </div>

        <p className="text-gray-500 text-sm">@{resume.holderUsername}</p>
        <p className="text-gray-500 text-sm">{resume.email}</p>

        <div className="flex items-center gap-2 mt-3 text-gray-600 text-sm">
          <Calendar size={16} />
          <span>{new Date(resume.createdAt).toLocaleDateString()}</span>
        </div>

        <a
          href={resume.pdfUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-2 bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm hover:bg-indigo-600 transition-all"
        >
          <FileText size={16} /> View Resume
        </a>
      </div>
    </div>
  );
}