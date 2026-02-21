"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import Input from "@/components/ui/Input";

export default function UploadTemplatesPage() {
  const [files, setFiles] = useState([]);
  const [templateCode, setTemplateCode] = useState("");

  const handleFileChange = (e) => {
    setFiles(e.target.files);
  };

  const handleUpload = async () => {
    if (!files.length) return alert("Please select files");

    const formData = new FormData();
    for (let file of files) {
      formData.append("template", file);
    }
    formData.append("code", templateCode);

    try {
      const res = await axios.post("/api/resume-templates/upload", {
        method: "POST",
        body: formData,
      });
      const {data} = await res;
      console.log("Uploaded:", data);
      alert("Templates uploaded successfully!");
    } catch (err) {
      console.error("Upload error:", err);
      alert("Upload failed");
    }
  };

  return (
    <div className="max-w-lg mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Upload Resume Templates</h1>

      <div className="space-y-4">
        <Input
          type="text"
          placeholder="Enter template code"
          value={templateCode}
          onChange={(e) => setTemplateCode(e.target.value)}
        />

        <Input
          type="file"
          multiple
          onChange={handleFileChange}
        />

        <Button onClick={handleUpload} className="w-full">
          Upload
        </Button>
      </div>
    </div>
  );
}
