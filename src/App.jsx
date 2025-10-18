import React, { useState } from "react";
import axios from "axios";
import { Trash2, Loader2 } from "lucide-react";

const DeleteUserForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    mobileNumber: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleDelete = async (e) => {
    e.preventDefault();

    const { name, mobileNumber, password } = formData;
    if (!name || !mobileNumber || !password) {
      setMessage("⚠️ Please enter name, mobile number, and password");
      return;
    }
    console.log(name, mobileNumber, password);

    setLoading(true);
    setMessage("");

    try {
      const res = await axios.delete(
        "https://api.poketstor.com/api/user/delete-user",
        {
          data: { name, mobileNumber, password },
        }
      );
      setMessage(res.data.message || "✅ User deleted successfully");
      setFormData({ name: "", mobileNumber: "", password: "" });
    } catch (error) {
      setMessage(error.response?.data?.message || "❌ Failed to delete user");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-md p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Delete Your Account
        </h1>

        <form onSubmit={handleDelete} className="space-y-5">
          <input
            type="text"
            name="name"
            placeholder="Enter username "
            value={formData.name}
            onChange={handleChange}
            className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500"
          />

          <input
            type="text"
            name="mobileNumber"
            placeholder="Enter mobile number"
            value={formData.mobileNumber}
            onChange={handleChange}
            className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500"
          />

          <input
            type="password"
            name="password"
            placeholder="Enter password"
            value={formData.password}
            onChange={handleChange}
            className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500"
          />

          <button
            type="submit"
            disabled={loading}
            className={`w-full flex items-center justify-center gap-2 p-3 text-white rounded-xl transition-all 
              ${
                loading
                  ? "bg-red-400 cursor-not-allowed"
                  : "bg-red-600 hover:bg-red-700"
              }`}
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin w-5 h-5" /> Deleting...
              </>
            ) : (
              <>
                <Trash2 className="w-5 h-5" /> Delete Account
              </>
            )}
          </button>
        </form>

        {message && (
          <p
            className={`text-center mt-5 font-medium ${
              message.includes("✅") ? "text-green-600" : "text-red-500"
            }`}
          >
            {message}
          </p>
        )}
      </div>
    </div>
  );
};

export default DeleteUserForm;
