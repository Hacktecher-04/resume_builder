import React from 'react'
import ProfileCard from '../ProfileCard'
import { Loader2 } from 'lucide-react'

const ProfilePage = ({user, signOut, setShowProfile}) => {
    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-50">
            <div className="bg-white text-black rounded-2xl w-11/12 max-w-md p-6 shadow-2xl relative">
                <button
                    onClick={() => setShowProfile(false)}
                    className="absolute top-3 right-3 text-gray-500 hover:text-black transition"
                >
                    ✕
                </button>
                {user ? (
                    <ProfileCard user={user} signOut={signOut} />
                ) : (
                    <Loader2 className="animate-spin" />
                )}
            </div>
        </div>
    )
}

export default ProfilePage