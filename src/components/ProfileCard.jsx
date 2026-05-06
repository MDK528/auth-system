export default function ProfileCard({
  currentUser,
  handleLogout,
  loading,
}) {
  return (
    <div className="space-y-4">
      <div className="bg-slate-800 p-5 rounded-xl border border-slate-700">
        <h2 className="text-xl font-semibold mb-4">
          Current User
        </h2>

        <div className="space-y-2 text-slate-300">
          <p>
            <span className="font-semibold text-white">
              Username:
            </span>{" "}
            {currentUser.username}
          </p>

          <p>
            <span className="font-semibold text-white">
              Email:
            </span>{" "}
            {currentUser.email}
          </p>

          <p>
            <span className="font-semibold text-white">
              Role:
            </span>{" "}
            {currentUser.role}
          </p>
        </div>
      </div>

      <button
        onClick={handleLogout}
        disabled={loading}
        className="w-full bg-red-500 hover:bg-red-600 transition-all py-3 rounded-xl font-semibold disabled:opacity-50"
      >
        {loading ? "Logging out..." : "Logout"}
      </button>
    </div>
  );
}