"use client";
import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Loader from "@/components/Loader";

const AuthCallback = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const token = searchParams.get("token");
    const refreshToken = searchParams.get("refreshToken");
    const user = searchParams.get("user");

    if (token && refreshToken) {
      localStorage.setItem("accessToken", token);
      localStorage.setItem("refreshToken", refreshToken);

      if (user) {
        try {
          localStorage.setItem("user", JSON.stringify(JSON.parse(user)));
        } catch {
          localStorage.setItem("user", user);
        }
      }

      setTimeout(() => {
        router.replace("/dashboard");
      }, 1500);
    }
  }, [searchParams, router]);

  return <Loader text="Logging you in..." />;
};

export default AuthCallback;
