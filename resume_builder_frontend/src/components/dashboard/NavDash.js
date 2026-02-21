import { User, PlusCircle } from "lucide-react";
import React from "react";

const NavDash = ({ setShowProfile, setShowTemplateModal }) => {
  return (
    <div className="flex justify-between items-center mb-10">
      <h1 className="text-xl sm:text-2xl font-bold">Your Resumes</h1>
      <div className="flex gap-3 items-center">
        <button
          onClick={() => setShowTemplateModal(true)}
          className="bg-white text-black font-semibold px-4 py-2 md:px-6 md:py-3 rounded-xl flex items-center gap-2 shadow-lg hover:bg-gray-200 transition"
        >
          <PlusCircle size={20} />
          <span className="hidden md:inline">Create Resume</span>
        </button>
        <button
          onClick={() => setShowProfile(true)}
          className="bg-white/10 p-3 rounded-xl hover:bg-white/20 transition"
        >
          <User size={20} />
        </button>
      </div>
    </div>
  );
};

export default NavDash;
