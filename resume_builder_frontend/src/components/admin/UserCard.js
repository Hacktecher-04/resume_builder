export default function UserCard({ user, onViewResume, onDelete }) {
  return (
    <div className="bg-white shadow-md rounded-xl p-4 hover:shadow-xl transition duration-300">
      <div className="flex items-center gap-4 mb-4">
        <img
          src={user.profilePicture}
          alt={user.name}
          className="w-12 h-12 rounded-full object-cover"
        />
        <div>
          <h2 className="text-lg font-semibold">{user.name}</h2>
          <p className="text-sm text-gray-500">{user.email}</p>
          <p className="text-sm font-medium text-indigo-600">{user.role}</p>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        {user.resumes.length > 0 ? (
          user.resumes.map((resume) => (
            <button
              key={resume._id}
              onClick={() => onViewResume(resume._id)}
              className="bg-indigo-500 text-white px-3 py-1 rounded-md hover:bg-indigo-600 transition"
            >
              View Resume
            </button>
          ))
        ) : (
          <p className="text-sm text-gray-400">No resumes</p>
        )}
      </div>
      <button
        onClick={onDelete}
        className="mt-3 w-full bg-red-500 text-white py-2 rounded-md hover:bg-red-600 transition"
      >
        Delete User
      </button>
    </div>
  );
}
