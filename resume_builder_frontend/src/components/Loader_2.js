"use client";
import React from "react";
import { Loader2 } from "lucide-react";

const Loader_2 = ({ message = "Loading...", fullScreen = false }) => {
    return (
        <div
            className={`flex flex-col items-center justify-center ${
                fullScreen ? "min-h-screen" : "py-10"
            }`}
            role="status"
        >
            <Loader2 className="animate-spin h-10 w-10 text-gray-500 mb-4" />
            <p className="text-gray-600">{message}</p>
        </div>
    );
};

export default Loader_2;
