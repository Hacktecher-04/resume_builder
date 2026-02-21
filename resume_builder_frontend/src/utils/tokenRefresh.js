"use client";
import axiosInstance from "@/utils/axios";
import axios from "@/utils/axios";
import { useRouter } from "next/navigation";

// ✅ Cookie parser
export function getCookieValue(name) {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(new RegExp("(^| )" + name + "=([^;]+)"));
  return match ? decodeURIComponent(match[2]) : null;
}

export async function tokenRefresh(refreshToken) {
  try {
    const response = await axiosInstance.get("/api/auth/refresh-token", {
      headers: { Authorization: `Bearer ${refreshToken}` },
      withCredentials: true,
    });
    return response.data;
  } catch (error) {
    console.error("Error refreshing token:", error.response?.data || error.message);
    return null;
  }
}

export async function getUser(router) {
  const accessTokenFromCookie = getCookieValue("accessToken");
  const refreshTokenFromCookie = getCookieValue("refreshToken");

  const accessTokenLS = localStorage.getItem("accessToken");
  const refreshTokenLS = localStorage.getItem("refreshToken");

  let accessToken = accessTokenFromCookie || accessTokenLS;
  const refreshToken = refreshTokenFromCookie || refreshTokenLS;

  if (!accessToken && !refreshToken) {
    router.push("/auth/login");
    return null;
  }

  try {
    const userRes = await axios.get("/api/auth/profile", {
      headers: { Authorization: `Bearer ${accessToken}` },
      withCredentials: true,
    });
    localStorage.setItem("user", JSON.stringify(userRes.data));
    return userRes.data;
  } catch (err) {
    if (refreshToken) {
      const newTokens = await tokenRefresh(refreshToken);
      if (newTokens?.accessToken) {
        localStorage.setItem("accessToken", newTokens.accessToken);
        accessToken = newTokens.accessToken;

        try {
          const retryUser = await axios.get("/api/auth/profile", {
            headers: { Authorization: `Bearer ${accessToken}` },
            withCredentials: true,
          });
          localStorage.setItem("user", JSON.stringify(retryUser.data));
          router.push("/dashboard");
          return retryUser.data;
        } catch (retryErr) {
          router.push("/auth/login");
          return null;
        }
      } else {
        router.push("/auth/login");
        return null;
      }
    } else {
      router.push("/auth/login");
      return null;
    }
  }
}