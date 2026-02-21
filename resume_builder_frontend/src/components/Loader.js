"use client";
import React from "react";

const Loader = ({ text = "Loading..." }) => {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-900">
      {/* Gradient Spinner */}
      <div className="relative w-20 h-20">
        <div className="absolute inset-0 rounded-full border-4 border-t-transparent border-blue-500 animate-spin"></div>
        <div className="absolute inset-1 rounded-full border-4 border-t-transparent border-purple-500 animate-spin-slow"></div>
      </div>

      {/* Loader Text */}
      <p className="mt-5 text-lg font-semibold text-white animate-pulse">
        {text}
      </p>
    </div>
  );
};

export default Loader;
