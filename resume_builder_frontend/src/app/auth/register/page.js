"use client"

import BackButton from '@/components/BackButton';
import Loader from '@/components/Loader';
import axios from '@/utils/axios';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { useState, useEffect } from 'react';
import { FcGoogle } from "react-icons/fc";

const RegisterPage = () => { // ✨ CHANGED: Better component name
    const router = useRouter(); // ✨ ADDED: Initialize the router
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        terms: false
    });

    // ✨ ADDED: States for loading and error handling
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setError(''); // Clear error on new input
        setFormData(prevData => ({
            ...prevData,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    useEffect(() => {
        setIsLoading(true);
        const checkAuth = () => {
            if (typeof window === "undefined") return;

            const cookies = document.cookie
                .split(";")
                .map(cookie => cookie.trim());

            const hasCookie = cookies.some(cookie =>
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

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('')

        if (formData.password !== formData.confirmPassword) {
            setError("Passwords do not match.");
            return;
        }
        if (!formData.terms) {
            setError("You must agree to the terms and conditions.");
            return;
        }

        setLoading(true);

        try {
            const response = await axios.post("/api/auth/register", {
                name: formData.name,
                email: formData.email,
                password: formData.password
            });

            if (response.status === 201 || response.status === 200) {
                localStorage.setItem('accessToken', response.data.accessToken);
                localStorage.setItem('refreshToken', response.data.refreshToken);

                router.push("/dashboard");
            }
        } catch (err) {
            if (err.response && err.response.data && err.response.data.message) {
                setError(err.response.data.message);
            } else {
                setError("Registration failed. Please try again later.");
            }
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleLogin = async () => {
        try {
            window.location.href = `${process.env.NEXT_PUBLIC_API_URL}/api/auth/google`;
        } catch (err) {
            console.error("Google login error:", err);
        }
    };

    return (
        <div className='min-h-full w-full flex flex-col gap-4 justify-center items-center bg-gray-200'>
            <h1 className='text-center text-4xl font-bold'>Sign Up</h1>
            <Link href="/" >
                <BackButton />
            </Link>
            <div style={{ background: "linear-gradient(245deg, #000 18.74%, #FFF 18.75%, #FFF 48.08%, #FFF 81.26%, #000 81.27%)" }} className='min-w-[36%] rounded-md shadow-md w-96'>
                <div className="py-4 px-8 w-full max-w-md">
                    <h2 className="text-sm text-gray-500 font-semibold mb-6">Create your account below</h2>

                    <form onSubmit={handleSubmit}>
                        {/* ✨ ADDED: Display error message here */}
                        {error && <p className="text-red-500 text-sm mb-4 text-center">{error}</p>}

                        <div className="mb-2">
                            {/* ✨ ACCESSIBILITY FIX: Added htmlFor and id */}
                            <label htmlFor='name' className="block mb-2 text-lg font-medium">Full Name</label>
                            <input
                                id='name'
                                onChange={handleChange}
                                type="text"
                                name="name"
                                value={formData.name}
                                required
                                className="w-full p-3 border bg-[#ffffffb7] border-gray-500 rounded"
                            />
                        </div>

                        <div className="mb-2">
                            <label htmlFor='email' className="block mb-2 text-lg font-medium">Email:</label>
                            <input
                                id='email'
                                onChange={handleChange}
                                type="email"
                                name="email"
                                value={formData.email}
                                required
                                className="w-full p-3 border bg-[#ffffffb7] border-gray-500 rounded"
                            />
                        </div>

                        <div className="mb-2">
                            <label htmlFor='password' className="block mb-2 text-lg font-medium">Password:</label>
                            <input
                                id='password'
                                onChange={handleChange}
                                type="password"
                                name="password"
                                value={formData.password}
                                required
                                className="w-full p-3 border bg-[#ffffffb7] border-gray-500 rounded"
                            />
                        </div>

                        <div className="mb-2">
                            <label htmlFor='confirmPassword' className="block mb-2 text-lg font-medium">Confirm Password:</label>
                            <input
                                id='confirmPassword'
                                onChange={handleChange}
                                type="password"
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                required
                                className="w-full p-3 border bg-[#ffffffb7] border-gray-500 rounded"
                            />
                        </div>

                        <div className="flex items-center gap-2 mb-4">
                            <input id='terms' onChange={handleChange} checked={formData.terms} type="checkbox" name="terms" required />
                            {/* ✨ ACCESSIBILITY FIX: Label for the checkbox */}
                            <label htmlFor='terms' className="text-sm text-gray-700">I agree to the <a href="#" className='underline text-gray-500' >Terms & Conditions</a></label>
                        </div>

                        <div className='w-full flex justify-center items-center'>
                            <button
                                type="submit"
                                // ✨ ADDED: Disable button when loading
                                disabled={loading}
                                className="px-16 bg-teal-500 text-white py-2 rounded hover:bg-teal-600 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
                            >
                                {isLoading ? 'Signing up...' : 'Sign up'}
                            </button>
                        </div>
                    </form>

                    <div className="text-center mt-6 text-gray-600 text-sm">
                        Already have an account?{' '}
                        {/* ✨ CHANGED: Use Next.js Link for navigation */}
                        <Link href="/auth/login" className="text-teal-600 hover:underline">
                            Sign in
                        </Link> or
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
}

export default RegisterPage;