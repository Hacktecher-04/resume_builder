"use client";
import { useEffect, useState, useRef } from "react";
import axios from "@/utils/axios";
import UserCard from "@/components/admin/UserCard";
import ResumeModal from "@/components/admin/ResumeModal";
import DeleteModal from "@/components/admin/DeleteModal";
import { Search } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const [selectedResume, setSelectedResume] = useState(null);
  const [deleteUser, setDeleteUser] = useState(null);
  const debounceRef = useRef(null);

  const fetchUsers = async (query = "") => {
    try {
      setLoading(true);
      setMessage("");
      const accessToken = localStorage.getItem("accessToken");
      if (!accessToken) throw new Error("No access token found.")
      const res = await axios.get(`/api/admin/users${query ? `?q=${query}` : ""}`, accessToken );
      if (res.data.success) {
        setUsers(res.data.users || []);
      } else {
        setMessage(res.data.message || "No users found.");
      }
    } catch (error) {
      console.log(error);
      setMessage("Something went wrong while fetching users.");
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearch(value);

    if (debounceRef.current) clearTimeout(debounceRef.current);

    debounceRef.current = setTimeout(() => fetchUsers(value), 500);
  };

  const handleDeleteUser = async (userId, message) => {
    try {
      await axios.delete(`/api/admin/users/${userId}`, { data: { message } });
      fetchUsers();
      setDeleteUser(null);
    } catch (err) {
      alert("Failed to delete user");
    }
  };

  return (
    <div className="h-screenp-4 sm:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-center mb-6 gap-4">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-3  text-gray-400" size={18} />
          <input
            type="text"
            value={search}
            onChange={handleSearchChange}
            placeholder="Search by name, email, username..."
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm transition"
          />
        </div>
      </div>
      {/* Messages */}
      {!loading && message && (
        <p className="text-center text-red-500 font-medium">{message}</p>
      )}

      {/* Users Grid */}
      {!loading && users.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {users.map((user) => (
              <motion.div
                key={user._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.3 }}
              >
                <UserCard
                  user={user}
                  onViewResume={() => setSelectedResume(user.resume)}
                  onDelete={() => setDeleteUser(user)}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Resume Modal */}
      {selectedResume && (
        <ResumeModal
          resume={selectedResume}
          onClose={() => setSelectedResume(null)}
        />
      )}

      {/* Delete Modal */}
      {deleteUser && (
        <DeleteModal
          user={deleteUser}
          onClose={() => setDeleteUser(null)}
          onDelete={handleDeleteUser}
        />
      )}
    </div>
  );
}
