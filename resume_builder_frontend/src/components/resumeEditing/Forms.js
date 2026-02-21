// Forms.jsx
"use client";
import React, { useState } from "react";
import resumeSchema from "../../utils/resumeSchema"; 
import Form from "./Form";

const Forms = () => {
  const [formData, setFormData] = useState({});

  const handleSubmit = () => {
    console.log("Form Data Submitted:", formData);
    // Add logic to send formData to backend/API
  };

  return (
    <div className="min-h-screen bg-black text-white p-10">
      <div className="max-w-6xl mx-auto space-y-12">
        {Object.keys(resumeSchema).map((categoryKey) => (
          <Form
            key={categoryKey}
            categoryKey={categoryKey}
            schema={resumeSchema}
            formData={formData}
            setFormData={setFormData}
          />
        ))}

        {/* Submit Button */}
        <div className="flex justify-center">
          <button
            onClick={handleSubmit}
            className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-8 rounded-xl shadow-md transition-transform transform hover:scale-105"
          >
            Submit
          </button>
        </div>
      </div>
    </div>
  );
};

export default Forms;
