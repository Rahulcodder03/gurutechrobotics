import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {

  const navigate = useNavigate();

  useEffect(() => {
    const isAdmin = localStorage.getItem("admin");
    if (!isAdmin) {
      navigate("/admin-login");
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("admin");
    navigate("/admin-login");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <div className="flex justify-between items-center mb-10">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded-lg"
        >
          Logout
        </button>
      </div>

      {/* Stats Section */}
      <div className="grid md:grid-cols-2 gap-6 mb-10">

        <div className="bg-blue-600 text-white p-6 rounded-xl">
          Total Admissions: 0
        </div>

        <div className="bg-green-600 text-white p-6 rounded-xl">
          Total Contacts: 0
        </div>

      </div>

      {/* Data Table Placeholder */}
      <div className="bg-white p-6 rounded-2xl shadow">
        <h2 className="text-xl font-semibold mb-4">Admissions List</h2>

        <table className="w-full border">
          <thead>
            <tr className="bg-gray-200">
              <th className="p-2 border">Name</th>
              <th className="p-2 border">Phone</th>
              <th className="p-2 border">Action</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td className="p-2 border">Sample Student</td>
              <td className="p-2 border">9999999999</td>
              <td className="p-2 border">
                <button className="bg-red-500 text-white px-3 py-1 rounded">
                  Delete
                </button>
              </td>
            </tr>
          </tbody>
        </table>

      </div>

    </div>
  );
}