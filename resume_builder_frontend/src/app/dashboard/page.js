"use client";
import React, { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import { getUser } from "@/utils/tokenRefresh";

import axios from "@/utils/axios";
import { FileText, PlusCircle, User, Loader2, LayoutTemplate } from "lucide-react";
import NavDash from "@/components/dashboard/NavDash";
import ProfilePage from "@/components/dashboard/ProfilePage";
import SelectTemp from "@/components/dashboard/SelectTemp";
function getCookieValue(name) {
    const match = document.cookie.match(new RegExp(`(^| )${name}=([^;]+)`));
    return match ? decodeURIComponent(match[2]) : null;
}
function signOut() {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("user");
    document.cookie = "accessToken=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    document.cookie = "refreshToken=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    window.location.href = "/auth/login";
}


const Page = () => {
    const router = useRouter();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [showProfile, setShowProfile] = useState(false);
    const [showTemplateModal, setShowTemplateModal] = useState(false);
    const [resumes, setResumes] = useState([]);
    const [templates, setTemplates] = useState([]);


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

    const getResume = async () => {
        const accessToken = window.localStorage.getItem("accessToken");

        try {
            const res = await axios.get("/api/user-resume/getAllUserResume", {
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                },
            });
            if (!res.data === null) {
                setResumes(res.data.resumes);
            }
            setResumes([])

        } catch (err) {
            console.log(err);
        }
    }

    const getTemplates = async () => {
        const accessToken = window.localStorage.getItem("accessToken");

        try {
            const res = await axios.get("/api/resume-templates/templates", {
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                },
            });
            if (!res.data === null) { setTemplates(res.data.templates); }
            setTemplates([])
        } catch (err) {
            console.log(err);
        }
    }

    useEffect(() => {
        getUser(router)
            .then((res) => {
                if (res) setUser(res);
                else router.push("/auth/login");
            })
            .catch((err) => {
                console.log("Error fetching user:", err);
                router.push("/auth/login");
            });
        fetchUser();
        getResume();
        getTemplates();
    }, []);

    useEffect(() => {
        setLoading(false);
    }, [router]);

    if (loading) {
        return (
            <div className="min-h-screen bg-black flex flex-col justify-center items-center text-white">
                <Loader2 className="animate-spin h-12 w-12 mb-4" />
                <p className="text-lg">Verifying your session...</p>
            </div>
        );
    }
    return (
        <div className="min-h-screen bg-black text-white px-4 sm:px-6 py-6 relative">
            {/* Header */}
            <NavDash setShowProfile={setShowProfile} setShowTemplateModal={setShowTemplateModal} />

            {/* Resume Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                {resumes.map((resume) => (
                    <div
                        key={resume.id}
                        className="bg-white/10 rounded-2xl p-6 shadow-lg hover:bg-white/20 transition-transform transform hover:-translate-y-1"
                    >
                        <div className="flex items-center gap-3 mb-3">
                            <FileText size={24} className="text-gray-300" />
                            <h2 className="text-lg font-semibold truncate">{resume.name}</h2>
                        </div>
                        <p className="text-gray-400 text-sm mb-5">
                            Created on {resume.date}
                        </p>
                        <div className="flex gap-3">
                            <button className="flex-1 bg-white text-black px-4 py-2 rounded-lg font-medium hover:bg-gray-200 transition">
                                View
                            </button>
                            <button className="flex-1 bg-white/20 text-white px-4 py-2 rounded-lg font-medium hover:bg-white/30 transition">
                                Download
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Template Section */}
            <div>
                <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                    <LayoutTemplate size={22} /> Choose a Template
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    {templates.map((tpl) => (
                        <div
                            key={tpl.id}
                            className="bg-white/10 rounded-2xl p-6 shadow-lg hover:bg-white/20 transition cursor-pointer"
                        >
                            <h3 className="text-lg font-semibold mb-2">{tpl.name}</h3>
                            <p className="text-gray-400 text-sm">{tpl.desc}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Profile Modal */}
            {showProfile && (
                <ProfilePage user={user} signOut={signOut} setShowProfile={setShowProfile} />
            )}

            {/* Template Selection Modal */}
            {showTemplateModal && (
                <SelectTemp templates={templates} setShowTemplateModal={setShowTemplateModal} />
            )}
        </div>
    );
};

export default Page;
