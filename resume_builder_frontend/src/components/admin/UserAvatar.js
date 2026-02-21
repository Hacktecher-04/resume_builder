import React from "react";

export default function UserAvatar({ profilePicture, name }) {
  if (profilePicture) {
    return (
      <img
        src={profilePicture}
        alt={name}
        className="w-12 h-12 rounded-full object-cover border shadow"
      />
    );
  }

  const initials = name ? name.charAt(0).toUpperCase() : "U";

  return (
    <div className="w-12 h-12 flex items-center justify-center bg-indigo-500 text-white rounded-full font-bold shadow">
      {initials}
    </div>
  );
}