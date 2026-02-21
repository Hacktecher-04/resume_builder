// Form.jsx
import React from "react";

const Form = ({ categoryKey, schema, formData, setFormData }) => {
  if (!schema[categoryKey]) return null;

  const { title, sections } = schema[categoryKey];

  const handleChange = (e, fieldName) => {
    setFormData((prev) => ({
      ...prev,
      [categoryKey]: {
        ...prev[categoryKey],
        [fieldName]: e.target.value,
      },
    }));
  };

  return (
    <div className="p-8 rounded-2xl shadow-lg bg-neutral-900 border border-neutral-700 text-white">
      {/* Title */}
      <h2 className="text-3xl font-extrabold mb-6 text-center text-white tracking-wide">
        {title}
      </h2>

      {sections.map((section, idx) => (
        <div key={idx} className="mb-8">
          <h3 className="text-lg font-semibold mb-3 text-neutral-300 border-b border-neutral-700 pb-2">
            {section.sectionTitle}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {section.fields.map((field) => {
              const isOptional = field.label.toLowerCase().includes("(optional)");
              return (
                <div key={field.name} className="flex flex-col">
                  <label className="text-sm mb-2 text-neutral-400">
                    {field.label}:
                  </label>
                  <input
                    type={field.type}
                    name={field.name}
                    placeholder={field.placeholder}
                    value={formData?.[categoryKey]?.[field.name] || ""}
                    onChange={(e) => handleChange(e, field.name)}
                    required={!isOptional}
                    className="px-4 py-3 rounded-lg bg-neutral-800 border border-neutral-600 text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                  />
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Form;
