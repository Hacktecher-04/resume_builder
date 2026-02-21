"use client";
import { useState, useEffect } from "react";
import AdminNavbar from "@/components/admin/AdminNavbar";

export default function AdminLayout({ children }) {
  const [windowWidth, setWindowWidth] = useState(0);

  useEffect(() => {
    setWindowWidth(window.innerWidth);
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const isDesktop = windowWidth >= 1024;

  return (
    <div className="h-screen bg-gradient-to-r from-gray-100  to-gray-200 relative">
      <AdminNavbar />
      <div
        className={`flex-1 flex flex-col ${
          isDesktop ? "lg:ml-64" : ""
        }`}
      >
        <main className="flex-1 p-5 pt-0">{children}</main>
      </div>
    </div>
  );
}
