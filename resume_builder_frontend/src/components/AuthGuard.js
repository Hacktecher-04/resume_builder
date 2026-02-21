"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function AuthGuard({ children }) {
  const router = useRouter();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const checkAuth = () => {
      if (typeof window === "undefined") return;

      const cookies = document.cookie
        .split(";")
        .map(cookie => cookie.trim());

      const hasCookie = cookies.some(
        cookie =>
          cookie.startsWith("accesstoken=") ||
          cookie.startsWith("refreshtoken=")
      );

      const hasLocalStorageToken =
        localStorage.getItem("accesstoken") ||
        localStorage.getItem("refreshtoken");

      if (hasCookie || hasLocalStorageToken) {
        router.replace("/dashboard");
      } else {
        setChecking(false); // Auth nahi mila → content render karo
      }
    };

    checkAuth();
  }, [router]);

  if (checking) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-900">
        <div className="w-16 h-16 border-4 border-blue-500 border-dashed rounded-full animate-spin"></div>
      </div>
    );
  }

  return <>{children}</>;
}
