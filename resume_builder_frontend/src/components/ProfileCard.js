import React from "react";

const ProfileCard = ({ user, signOut }) => {
  // Handle both `user` and `user.user`
  const userdata = user?.user || user;

  if (!userdata) {
    return <p className="text-center text-gray-500">No user data available</p>;
  }
  
  return (
    <div className="flex flex-col items-center text-center">
      <img
        src={userdata.profilePicture || "/default-avatar.png"} // ✅ fallback image
        alt={userdata.name || "User"}
        className="w-24 h-24 rounded-full object-cover border shadow"
      />
      <h2 className="text-xl font-semibold mt-2">
        {userdata.name || "Unnamed User"}
      </h2>
      <p className="text-gray-600 text-sm mb-4">
        {userdata.email || "No email available"}
      </p>

      <div className="space-y-3 w-full">
        <button className="w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800 transition">
          Edit Profile
        </button>
        <button
          onClick={signOut}
          className="w-full bg-gray-200 py-2 rounded-lg hover:bg-gray-300 transition"
        >
          Log Out
        </button>
      </div>
    </div>
  );
};

export default ProfileCard;
