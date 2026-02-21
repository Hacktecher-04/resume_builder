import Link from "next/link";
import React from "react";

const SelectTemp = ({ templates, setShowTemplateModal }) => {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-50">
      <div className="bg-white text-black rounded-2xl w-11/12 max-w-lg p-6 shadow-2xl relative">
        <button
          onClick={() => setShowTemplateModal(false)}
          className="absolute top-3 right-3 text-gray-500 hover:text-black transition"
        >
          ✕
        </button>
        <h2 className="text-xl font-bold mb-4">Select a Template</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {templates.map((tpl) => (
            <Link
              key={tpl.id}
              href={{
                pathname: "/create/select-template",
                query: { templateId: tpl.name.toLowerCase() },
              }}
              onClick={() => setShowTemplateModal(false)}
              className="border rounded-xl p-4 hover:bg-gray-100 cursor-pointer block"
            >
              <h3 className="font-semibold">{tpl.name}</h3>
              <p className="text-sm text-gray-600">{tpl.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SelectTemp;
