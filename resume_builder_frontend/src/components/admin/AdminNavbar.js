"use client";
import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  Menu,
  Users,
  FileText,
  LayoutTemplate,
  BarChart2,
  Settings,
  LogOut,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const menuItems = [
  { name: "Users", icon: Users, path: "/admin/users" },
  { name: "Resumes", icon: FileText, path: "/admin/resumes" },
  { name: "Templates", icon: LayoutTemplate, path: "/admin/templates" },
  { name: "Reports", icon: BarChart2, path: "/admin/reports" },
  { name: "Analytics", icon: BarChart2, path: "/admin/analytics" },
  { name: "Settings", icon: Settings, path: "/admin/settings" },
];

export default function AdminLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [windowWidth, setWindowWidth] = useState(0);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    setWindowWidth(window.innerWidth);
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const isDesktop = windowWidth >= 1024;

  return (
    <div className="flex flex-col">
      {/* Desktop Sidebar */}
      {isDesktop && (
        <aside className="fixed z-40 bg-white shadow-2xl w-64 flex flex-col rounded-r-2xl h-full">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-indigo-600">Admin Panel</h2>
            <p className="text-sm text-gray-500">Manage your app</p>
          </div>
          <nav className="flex flex-col gap-2 p-4 flex-1">
            {menuItems.map((item) => {
              const active = pathname === item.path;
              return (
                <button
                  key={item.path}
                  onClick={() => router.push(item.path)}
                  className={`flex items-center gap-3 px-4 py-2 rounded-xl transition-all duration-200
                    ${active
                      ? "bg-indigo-100 text-indigo-700 font-semibold shadow-sm"
                      : "text-gray-600 hover:bg-gray-100 hover:text-indigo-600"
                    }`}
                >
                  <item.icon size={20} />
                  <span>{item.name}</span>
                </button>
              );
            })}
          </nav>
          <div className="p-4 border-t border-gray-200">
            <button className="flex items-center gap-2 w-full px-3 py-2 rounded-xl text-red-500 hover:bg-red-50 transition-colors">
              <LogOut size={20} /> Logout
            </button>
          </div>
        </aside>
      )}

      {/* Mobile Topbar */}
      <div className="flex-1 flex flex-col lg:ml-64">
        <header className="flex items-center justify-between px-4 sm:px-6 py-4 bg-white shadow-md sticky top-0 z-30">
          {!isDesktop && (
            <button
              className="p-2 rounded-lg hover:bg-gray-200 transition"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu size={22} />
            </button>
          )}
          <h1 className="text-lg font-semibold capitalize text-gray-700">
            {menuItems.find((m) => m.path === pathname)?.name || "Dashboard"}
          </h1>
        </header>

        <main className="p-4 sm:p-6 flex-1">{children}</main>
      </div>

      {/* Mobile Overlay Sidebar */}
      <AnimatePresence>
        {!isDesktop && sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/30"
            onClick={() => setSidebarOpen(false)}
          >
            <motion.aside
              initial={{ y: -300 }}
              animate={{ y: 0 }}
              exit={{ y: -300 }}
              transition={{ duration: 0.3 }}
              className="absolute top-0 left-1/2 -translate-x-1/2 bg-white shadow-2xl flex flex-col p-6 rounded-b-2xl max-h-[80vh] w-[90vw] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="text-2xl font-bold text-indigo-600 mb-2">Admin Panel</h2>
              <p className="text-sm text-gray-500 mb-4">Manage your app</p>
              <nav className="flex flex-col gap-2 flex-1">
                {menuItems.map((item) => {
                  const active = pathname === item.path;
                  return (
                    <button
                      key={item.path}
                      onClick={() => {
                        router.push(item.path);
                        setSidebarOpen(false);
                      }}
                      className={`flex items-center gap-3 px-4 py-2 rounded-xl transition-all duration-200
                        ${active
                          ? "bg-indigo-100 text-indigo-700 font-semibold shadow-sm"
                          : "text-gray-600 hover:bg-gray-100 hover:text-indigo-600 hover:shadow-md"
                        }`}
                    >
                      <item.icon size={20} />
                      <span>{item.name}</span>
                    </button>
                  );
                })}
              </nav>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}