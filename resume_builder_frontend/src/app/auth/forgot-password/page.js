"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import BackButton from "@/components/BackButton";
import axios from "@/utils/axios";

const ForgotPasswordPage = () => {
  const router = useRouter();

  const [step, setStep] = useState("email");

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fadeClass = "transition-opacity duration-700 ease-in-out";
  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      // Verify Email
      const verifyResp = await axios.post("/api/auth/email/check", { email });
      if (!verifyResp.status === 200) throw new Error(verifyResp.data.message || "Email not valid");

      // Auto send OTP after verify
      const otpResp = await axios.post("/api/auth/send-otp", { email });
      if (!otpResp.status === 200) throw new Error(otpResp.data.message || "Failed to send OTP");

      setStep("otp");
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Error verifying email");
    } finally {
      setLoading(false);
    }
  };

  // Step 2: Verify OTP
  const handleOtpSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const resp = await axios.post("/api/auth/verify-otp", { email, otp });
      if (!resp.status === 200) throw new Error(resp.data.message || "Invalid OTP");
      if(!resp.data.accessToken) throw new Error("Invalid OTP")
      localStorage.setItem("accessToken", resp.data.accessToken);

      setStep("reset");
    } catch (err) {
      setError(err.response?.data?.message || err.message || "OTP verification failed");
    } finally {
      setLoading(false);
    }
  };

  const handleResetSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (newPassword.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setLoading(true);
    try {
      const resp = await axios.post("/api/auth/reset-password", { newPassword }, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
        },
        withCredentials: true,
      });
      if (!resp.status === 200) throw new Error(resp.data.message || "Failed to reset password");

      router.push("/auth/login");
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Error resetting password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='relative h-full w-full flex flex-col gap-5 justify-center items-center bg-gray-200 p-5'>
      <Link href='/auth/login'>
        <BackButton />
      </Link>

      <h1 className='text-4xl font-bold text-center'>Forgot Password</h1>

      <div
        style={{
          background:
            'linear-gradient(245deg, #000 18.74%, #FFF 18.75%, #FFF 48.08%, #FFF 81.26%, #000 81.27%)',
        }}
        className='min-w-[35%] p-5 rounded-md shadow-md w-96'
      >
        <div className='p-8 w-full max-w-md'>
          {/* Step 1: Email verification */}
          {step === 'email' && (
            <form
              onSubmit={handleEmailSubmit}
              className={`w-full ${fadeClass}`}
              style={{ opacity: step === 'email' ? 1 : 0 }}
            >
              <p className='mb-4 text-gray-500 text-sm font-semibold'>
                Enter your email to receive a verification OTP.
              </p>

              <input
                type='email'
                name='email'
                placeholder='Email address'
                className='w-full p-3 mb-4 border border-gray-500 rounded bg-[#ffffffb7]'
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={loading}
              />

              {error && <p className='text-red-500 mb-4 text-sm'>{error}</p>}

              <button
                type='submit'
                className='w-full py-3 bg-teal-500 text-white rounded hover:bg-teal-600 transition disabled:opacity-50'
                disabled={loading}
              >
                {loading ? 'Verifying...' : 'Verify Email & Send OTP'}
              </button>
            </form>
          )}

          {/* Step 2: OTP verification */}
          {step === 'otp' && (
            <form
              onSubmit={handleOtpSubmit}
              className={`w-full ${fadeClass}`}
              style={{ opacity: step === 'otp' ? 1 : 0 }}
            >
              <p className='mb-4 text-gray-500 text-sm font-semibold'>
                Enter the OTP sent to <strong>{email}</strong>.
              </p>

              <input
                type='text'
                name='otp'
                placeholder='OTP'
                className='w-full p-3 mb-4 border border-gray-500 rounded bg-[#ffffffb7]'
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                required
                disabled={loading}
                maxLength={6}
              />

              {error && <p className='text-red-500 mb-4 text-sm'>{error}</p>}

              <button
                type='submit'
                className='w-full py-3 bg-teal-500 text-white rounded hover:bg-teal-600 transition disabled:opacity-50'
                disabled={loading}
              >
                {loading ? 'Verifying OTP...' : 'Verify OTP'}
              </button>
            </form>
          )}

          {/* Step 3: Reset Password */}
          {step === 'reset' && (
            <form
              onSubmit={handleResetSubmit}
              className={`w-full ${fadeClass}`}
              style={{ opacity: step === 'reset' ? 1 : 0 }}
            >
              <p className='mb-4 text-gray-500 text-sm font-semibold'>
                Set your new password.
              </p>

              <input
                type='password'
                name='newPassword'
                placeholder='New Password'
                className='w-full p-3 mb-4 border border-gray-500 rounded bg-[#ffffffb7]'
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
                disabled={loading}
              />

              <input
                type='password'
                name='confirmPassword'
                placeholder='Confirm Password'
                className='w-full p-3 mb-4 border border-gray-500 rounded bg-[#ffffffb7]'
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                disabled={loading}
              />

              {error && <p className='text-red-500 mb-4 text-sm'>{error}</p>}

              <button
                type='submit'
                className='w-full py-3 bg-teal-500 text-white rounded hover:bg-teal-600 transition disabled:opacity-50'
                disabled={loading}
              >
                {loading ? 'Resetting Password...' : 'Reset Password'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>

  );
};

export default ForgotPasswordPage;
