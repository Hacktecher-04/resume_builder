"use client";
import BackButton from "@/components/BackButton";
import Loader from "@/components/Loader";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { FcGoogle } from "react-icons/fc";
import axios from "@/utils/axios";

const Page = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const router = useRouter();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ Check authentication on mount
  useEffect(() => {
    setIsLoading(true);
    const checkAuth = () => {
      if (typeof window === "undefined") return;

      const cookies = document.cookie.split(";").map((cookie) => cookie.trim());
      const hasCookie = cookies.some(
        (cookie) =>
          cookie.startsWith("accessToken=") || cookie.startsWith("refreshToken=")
      );

      const hasLocalStorageToken =
        localStorage.getItem("accessToken") || localStorage.getItem("refreshToken");

      if (hasCookie || hasLocalStorageToken) {
        router.replace("/dashboard");
      } else {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, [router]);

  if (isLoading) {
    return <Loader />;
  }

  // ✅ Login submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await axios.post("/api/auth/login", formData);

      if (response.data.accessToken) {
        localStorage.setItem("accessToken", response.data.accessToken);
        localStorage.setItem("refreshToken", response.data.refreshToken);
        router.push("/dashboard");
      } else {
        setError(response.data.message || "Login failed");
      }
    } catch (err) {
      setError(err.response?.data?.message || "An error occurred during login.");
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = () => {
    router.push("/auth/forgot-password");
  };

  const handleGoogleLogin = async () => {
    try {
      window.location.href = `${process.env.NEXT_PUBLIC_API_URL}/api/auth/google`;
    } catch (err) {
      console.error("Google login error:", err);
    }
  };

  return (
    <div className="relative h-full w-full flex flex-col gap-5 justify-center items-center bg-gray-200">
      <Link href="/">
        <BackButton />
      </Link>
      <h1 className="text-center text-4xl font-bold">Login Page</h1>

      <div
        style={{
          background:
            "linear-gradient(245deg, #000 18.74%, #FFF 18.75%, #FFF 48.08%, #FFF 81.26%, #000 81.27%)",
        }}
        className="min-w-[35%] p-5 rounded-md shadow-md w-96"
      >
        <div className="p-8 w-full max-w-md">
          <h2 className="text-sm text-gray-400 font-semibold mb-6">
            Please enter your details below.
          </h2>

          {/* ✅ FORM STARTS */}
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block mb-2 text-lg font-medium">
                Email or Username:
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full p-3 border bg-[#ffffffb7] border-gray-500 rounded"
              />
            </div>

            <div className="mb-2">
              <label className="block mb-2 text-lg font-medium">Password:</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                className="w-full p-3 border bg-[#ffffffb7] border-gray-500 rounded"
              />
            </div>

            {error && <p className="text-red-500 text-sm mb-3">{error}</p>}

            <div className="flex justify-end mb-4">
              <button
                type="button"
                onClick={handleForgotPassword}
                className="text-blue-600 text-sm hover:underline"
              >
                Forgot Password?
              </button>
            </div>

            <div className="w-full flex justify-center items-center">
              <button
                type="submit"
                disabled={loading}
                className="px-15 bg-teal-500 text-white py-2 rounded hover:bg-teal-600 transition disabled:opacity-50"
              >
                {loading ? "Logging in..." : "Login"}
              </button>
            </div>
          </form>
          {/* ✅ FORM ENDS */}

          <div className="text-center mt-6 text-gray-600">
            Don’t have an account?{" "}
            <Link href="/auth/register" className="text-teal-600 hover:underline">
              Sign up
            </Link>{" "}
            or
          </div>

          <div className="flex justify-center mt-4">
            <button
              type="button"
              onClick={handleGoogleLogin}
              className="flex items-center gap-2 border border-teal-500 px-4 py-2 rounded text-teal-600 hover:bg-teal-50"
            >
              <FcGoogle className="w-5 h-5" />
              Google
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;