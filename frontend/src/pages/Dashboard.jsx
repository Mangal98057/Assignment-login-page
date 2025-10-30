import { useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import axios from "axios";
import { logout } from "../features/AuthSlice";

export default function Dashboard() {
  const dispatch = useDispatch();
  const [users, setUsers] = useState([]);
  const [editUser, setEditUser] = useState(null);
  const token = localStorage.getItem("token");

  // Fetch user
  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/auth/users", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUsers(res.data);
    } catch (error) {
      console.error(" Failed to fetch users:", error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Format date
  const formatDate = (dateStr) => {
    if (!dateStr) return "-";
    return new Date(dateStr).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // Delete user
  const handleDelete = async (id, name) => {
    if (!confirm(`Are you sure you want to delete ${name}?`)) return;

    try {
      await axios.delete(`http://localhost:5000/api/auth/users/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert(`${name} deleted successfully`);
      fetchUsers();
    } catch (error) {
      console.error(" Delete failed:", error);
      alert("Failed to delete user");
    }
  };

  // Edit user
  const handleEdit = (user) => {
    setEditUser(user);
  };

  const handleUpdate = async () => {
    if (!editUser) return;

    try {
      await axios.put(
        `http://localhost:5000/api/auth/users/${editUser._id}`,
        editUser,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      alert("User updated successfully");
      setEditUser(null);
      fetchUsers();
    } catch (error) {
      console.error("Update failed:", error);
      alert("Failed to update user");
    }
  };

  // Logout
  const handleLogout = () => {
    dispatch(logout());
    window.location.href = "/login";
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-teal-500 via-cyan-600 to-blue-700 py-10 px-4">
      <div className="bg-[#1f2a40] text-white rounded-2xl shadow-2xl w-full max-w-7xl p-8">
        <h2 className="text-3xl font-bold text-center mb-8 text-teal-400">
          User Management Dashboard
        </h2>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-700 rounded-lg">
            <thead className="bg-[#2c3e55] text-teal-300 uppercase text-sm tracking-wide">
              <tr>
                <th className="py-3 px-4 text-left">#</th>
                <th className="py-3 px-4 text-left">Name</th>
                <th className="py-3 px-4 text-left">Email</th>
                <th className="py-3 px-4 text-left">DOB</th>
                <th className="py-3 px-4 text-left">Role</th>
                <th className="py-3 px-4 text-left">Created On</th>
                <th className="py-3 px-4 text-left">Status</th>
                <th className="py-3 px-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.length > 0 ? (
                users.map((u, i) => (
                  <tr
                    key={u._id}
                    className={`${
                      i % 2 === 0 ? "bg-[#24344e]" : "bg-[#1f2a40]"
                    } hover:bg-[#30445f] transition duration-200`}
                  >
                    <td className="py-3 px-4 text-gray-300">{i + 1}</td>
                    <td className="py-3 px-4 font-medium text-gray-100">
                      {u.name}
                    </td>
                    <td className="py-3 px-4 text-gray-300">{u.email}</td>
                    <td className="py-3 px-4 text-gray-300">{u.dob}</td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          u.role === "Admin"
                            ? "bg-yellow-200 text-yellow-800"
                            : "bg-blue-200 text-blue-800"
                        }`}
                      >
                        {u.role || "User"}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-gray-300">
                      {formatDate(u.createdAt)}
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          u.status === "Active"
                            ? "bg-green-200 text-green-800"
                            : "bg-red-200 text-red-800"
                        }`}
                      >
                        {u.status || "Inactive"}
                      </span>
                    </td>
                    <td className="py-3 px-4 flex justify-center gap-3">
                      <button
                        className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded-md text-sm font-medium shadow transition duration-200"
                        onClick={() => handleEdit(u)}
                      >
                        Edit
                      </button>
                      <button
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md text-sm font-medium shadow transition duration-200"
                        onClick={() => handleDelete(u._id, u.name)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="8"
                    className="text-center py-6 text-gray-400 italic"
                  >
                    No users found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Logout Button */}
        <div className="flex justify-center mt-10">
          <button
            onClick={handleLogout}
            className="bg-teal-400 hover:bg-teal-500 text-[#1f2a40] font-semibold px-8 py-2 rounded-lg shadow-md transition-transform transform hover:scale-105"
          >
            Logout
          </button>
        </div>
      </div>

      {/* ✅ Edit Modal */}
      {editUser && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
          <div className="bg-[#1f2a40] text-white p-6 rounded-xl shadow-2xl w-96">
            <h3 className="text-xl font-semibold mb-4 text-teal-400 text-center">
              Edit User
            </h3>
            <div className="space-y-3">
              <input
                type="text"
                value={editUser.name}
                onChange={(e) =>
                  setEditUser({ ...editUser, name: e.target.value })
                }
                className="w-full px-3 py-2 rounded bg-[#2c3e55] text-white focus:outline-none"
                placeholder="Name"
              />
              <input
                type="email"
                value={editUser.email}
                onChange={(e) =>
                  setEditUser({ ...editUser, email: e.target.value })
                }
                className="w-full px-3 py-2 rounded bg-[#2c3e55] text-white focus:outline-none"
                placeholder="Email"
              />
              <select
                value={editUser.role}
                onChange={(e) =>
                  setEditUser({ ...editUser, role: e.target.value })
                }
                className="w-full px-3 py-2 rounded bg-[#2c3e55] text-white focus:outline-none"
              >
                <option value="User">User</option>
                <option value="Admin">Admin</option>
              </select>
            </div>

            <div className="flex justify-between mt-6">
              <button
                onClick={() => setEditUser(null)}
                className="px-4 py-2 rounded bg-gray-500 hover:bg-gray-600"
              >
                Cancel
              </button>
              <button
                onClick={handleUpdate}
                className="px-4 py-2 rounded bg-teal-400 text-[#1f2a40] hover:bg-teal-500 font-semibold"
              >
                Update
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
