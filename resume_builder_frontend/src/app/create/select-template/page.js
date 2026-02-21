"use client";
import React, { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Briefcase, Database, Users, FileText, User, ArrowLeft } from "lucide-react";
import axios from "@/utils/axios"

function signOut() {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("user");
    document.cookie = "accessToken=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    document.cookie = "refreshToken=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    window.location.href = "/auth/login";
}

const Page = () => {
    const [user, setUser] = useState(null);
    const router = useRouter();
    const searchParams = useSearchParams();

    // Read query param ?templateId=modern / minimalist / creative
    const queryCategory = searchParams.get("templateId");
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [previewTemplate, setPreviewTemplate] = useState(null);
    const [showProfile, setShowProfile] = useState(false);

    const fetchUser = async () => {
        const userData = window.localStorage.getItem("user");
        const user = JSON.parse(userData);

        if (user) {
            setUser(user.user);

        } else {
            const res = await getUser(router);
            if (res) {
                setUser(res);
            } else {
                router.push("/auth/login");
            }
        }
    }



    // Categories
    const categories = [
        { id: "software", label: "Software", icon: <Briefcase size={18} /> },
        { id: "data", label: "Data", icon: <Database size={18} /> },
        { id: "management", label: "Management", icon: <Users size={18} /> },
    ];

    // Templates
    const templates = {
        software: [
            { id: 1, name: "Modern Developer", preview: "/templates/dev-modern.png", category: "modern" },
            { id: 2, name: "Minimal Coder", preview: "/templates/dev-minimal.png", category: "minimalist" },
        ],
        data: [
            { id: 3, name: "Analyst Pro", preview: "/templates/data-analyst.png", category: "professional" },
            { id: 4, name: "Data Scientist", preview: "/templates/data-science.png", category: "creative" },
        ],
        management: [
            { id: 5, name: "Corporate Manager", preview: "/templates/manager.png", category: "corporate" },
            { id: 6, name: "Executive Profile", preview: "/templates/executive.png", category: "modern" },
        ],
    };

    // On page load → select category based on query param
    useEffect(() => {
        if (queryCategory) {
            const foundCategory = Object.keys(templates).find((cat) =>
                templates[cat].some((t) => t.category === queryCategory)
            );
            if (foundCategory) setSelectedCategory(foundCategory);
        }
        fetchUser();
    }, [queryCategory]);

    const handleTemplateSelect = (templateId) => {
        router.push(`/resume/editor?template=${templateId}`);
    };

    return (
        <div className="min-h-screen bg-black text-white px-6 py-8">
            {/* Header / Navigation */}
            <div className="flex justify-between items-center mb-10">
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => router.push("/dashboard")}
                        className="bg-white/10 px-3 py-2 rounded-lg hover:bg-white/20 transition flex items-center gap-2"
                    >
                        <ArrowLeft size={18} />
                        Back
                    </button>
                    <h1 className="text-2xl font-bold">Choose a Resume Template</h1>
                </div>

                <button
                    onClick={() => setShowProfile(true)}
                    className="bg-white/10 px-4 py-3 rounded-xl hover:bg-white/20 transition flex items-center gap-2"
                >
                    <User size={20} />
                    Profile
                </button>
            </div>

            {/* Category Selector */}
            <div className="flex flex-wrap gap-4 mb-10">
                {categories.map((cat) => (
                    <button
                        key={cat.id}
                        onClick={() => setSelectedCategory(cat.id)}
                        className={`flex items-center gap-2 px-5 py-3 rounded-xl font-medium transition ${selectedCategory === cat.id
                            ? "bg-white text-black"
                            : "bg-white/10 hover:bg-white/20"
                            }`}
                    >
                        {cat.icon}
                        {cat.label}
                    </button>
                ))}
            </div>

            {/* Template Grid */}
            {selectedCategory ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {templates[selectedCategory].map((template) => (
                        <div
                            key={template.id}
                            className="bg-white/10 rounded-2xl overflow-hidden shadow-lg hover:scale-[1.02] transition"
                        >
                            <div className="h-52 bg-gray-800 flex items-center justify-center">
                                <FileText size={48} className="text-gray-400" />
                            </div>
                            <div className="p-4">
                                <h2 className="text-lg font-semibold">{template.name}</h2>
                                <p className="text-gray-400 text-sm mb-4">
                                    {template.category.charAt(0).toUpperCase() +
                                        template.category.slice(1)}{" "}
                                    Template
                                </p>

                                <div className="flex gap-3">
                                    <button
                                        onClick={() => setPreviewTemplate(template)}
                                        className="w-1/2 bg-gray-200 text-black py-2 rounded-lg hover:bg-gray-300 transition"
                                    >
                                        View
                                    </button>
                                    <button
                                        onClick={() => handleTemplateSelect(template.id)}
                                        className="w-1/2 bg-white text-black py-2 rounded-lg font-medium hover:bg-gray-200 transition"
                                    >
                                        Use
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-gray-400 text-lg">Please select a category above</div>
            )}

            {/* Preview Modal */}
            {previewTemplate && (
                <div className="fixed inset-0 flex items-center justify-center bg-black/70 backdrop-blur-sm z-50">
                    <div className="bg-white text-black rounded-2xl w-[90%] max-w-2xl p-6 relative shadow-2xl">
                        <button
                            onClick={() => setPreviewTemplate(null)}
                            className="absolute top-3 right-3 text-gray-600 hover:text-black text-xl"
                        >
                            ✕
                        </button>

                        <h2 className="text-xl font-semibold mb-4">{previewTemplate.name}</h2>
                        <div className="h-96 bg-gray-100 flex items-center justify-center rounded-lg overflow-hidden">
                            <img
                                src={previewTemplate.preview}
                                alt={previewTemplate.name}
                                className="h-full w-auto object-contain"
                            />
                        </div>

                        <button
                            onClick={() => handleTemplateSelect(previewTemplate.id)}
                            className="mt-6 w-full bg-black text-white py-3 rounded-lg font-medium hover:bg-gray-800 transition"
                        >
                            Use This Template
                        </button>
                    </div>
                </div>
            )}

            {/* Profile Modal */}
            {showProfile && (
                <div className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm">
                    <div className="bg-gradient-to-br from-gray-900 to-gray-800 text-black rounded-2xl w-8/14 max-w-md p-5 border border-gray-700 hover:border-gray-600 shadow-2xl relative">
                        <button
                            onClick={() => setShowProfile(false)}
                            className="absolute top-6 right-5 text-gray-500 hover:text-black transition"
                        >
                            ✕
                        </button>
                        <div className="flex flex-col items-center text-center bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl max-w-sm transition-all p-4 duration-300">
                            {/* Profile Image */}
                            <div className="relative">
                                <img
                                    src={user.profilePicture}
                                    alt={user.name}
                                    className="w-28 h-28 rounded-full object-cover border-4 border-gray-700 shadow-lg"
                                />
                                {/* Role Badge */}
                                <span
                                    className={`absolute bottom-2 right-2 px-3 py-1 text-xs font-semibold rounded-full shadow-lg
                                       ${user.role === "admin"
                                            ? "bg-red-600/90 text-white"
                                            : "bg-blue-600/90 text-white"}`}
                                >
                                    {user.role === "admin" ? "Admin" : "User"}
                                </span>
                            </div>

                            {/* User Info */}
                            <h2 className="text-2xl font-bold mt-4 text-white">{user.name}</h2>
                            <p className="text-gray-400 text-sm">@{user.username}</p>
                            <p className="text-gray-400 text-sm mb-4">{user.email}</p>

                            {/* Buttons */}
                            <div className="space-y-3 w-full">
                                <button className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-2 rounded-lg font-medium hover:scale-105 hover:shadow-lg transition-transform">
                                    Edit Profile
                                </button>
                                <button
                                    onClick={signOut}
                                    className="w-full bg-gray-700 text-gray-200 py-2 rounded-lg font-medium hover:bg-gray-600 hover:scale-105 transition-transform"
                                >
                                    Log Out
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Page;
