"use client"
import { Menu, User } from 'lucide-react'
import React, { useState } from 'react'
import ProfilePage from './dashboard/ProfilePage';

function signOut() {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("user");
    document.cookie = "accessToken=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    document.cookie = "refreshToken=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    window.location.href = "/auth/login";
}

const Nav2 = (user) => {
    const [showProfile, setShowProfile] = useState(false);
    return (
        <div className='w-full py-2 flex justify-between items-center px-4'>
            <Menu size={30} className='' />
            <button
                onClick={() => setShowProfile(true)}
                className="bg-white/10 p-3 rounded-xl hover:bg-white/20 transition"
            >
                <User size={20} />
            </button>
            {/* Profile Modal */}
            {showProfile && (
                <ProfilePage user={user.user.user} signOut={signOut} setShowProfile={setShowProfile} />
            )}
        </div>
    )
}

export default Nav2