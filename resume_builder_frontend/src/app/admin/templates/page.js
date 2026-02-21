"use client";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getUser } from "@/utils/tokenRefresh"
import axios from "@/utils/axios";

export default function TemplatesPage() {
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);

  // fetch templates from backend
  const fetchTemplates = async () => {
    const accessToken = window.localStorage.getItem("accessToken");
    if (!accessToken) return;
    try {
      const res = await axios.get("/api/resume-templates/templates", {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });
      const {data} = res;
      if (!data === null) {setTemplates(data);}
      else {setTemplates([]);}
      setLoading(false);
    } catch (err) {
      console.error("Error fetching templates:", err);
    }
  };

  useEffect(() => {
    getUser();
    fetchTemplates();
  }, []);

  // delete template by id
  const deleteTemplate = async (id) => {
    const header = {
      Authorization: `Bearer ${window.localStorage.getItem("accessToken")}`,
    };
    try {
      await axios.delete("/api/resume-templates/delete", {
        header
      });
      setTemplates((prev) => prev.filter((t) => t._id !== id));
    } catch (err) {
      console.error("Error deleting template:", err);
    }
  };

  if (loading) return <p className="text-center py-10">Loading templates...</p>;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Resume Templates</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {templates.map((template) => (
          <Card key={template._id} className="shadow-lg rounded-2xl">
            <CardContent className="p-4">
              <p className="font-medium">{template.name || "Unnamed Template"}</p>
              <div className="flex justify-between items-center mt-4">
                <a
                  href={template.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 underline"
                >
                  View
                </a>
                <Button
                  variant="destructive"
                  onClick={() => deleteTemplate(template._id)}
                >
                  Delete
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}