import React, { useState, useEffect } from "react";
import { request } from "../../utils/request";
import { toast } from "react-toastify";
import { FaBell, FaTimes, FaPaperPlane } from "react-icons/fa";

const NotificationManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const [formData, setFormData] = useState({
    user_id: "",
    send_to_all: false,
    message: "",
    type: "info",
  });

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await request("admin/users", "get");
      // Ensure users is always an array
      const usersData = response.users || response.data || response;
      setUsers(Array.isArray(usersData) ? usersData : []);
    } catch (error) {
      console.error("Error fetching users:", error);
      setUsers([]); // Set to empty array on error
      toast.error("Failed to load users");
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.send_to_all && !formData.user_id) {
      toast.error("Please select a user or choose to send to all users");
      return;
    }

    if (!formData.message.trim()) {
      toast.error("Message is required");
      return;
    }

    try {
      setLoading(true);
      const response = await request("admin/notifications", "post", formData);
      toast.success(response.message || "Notification sent successfully");
      setShowModal(false);
      resetForm();
    } catch (error) {
      console.error("Error sending notification:", error);
      toast.error(
        error.response?.data?.message || "Failed to send notification"
      );
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      user_id: "",
      send_to_all: false,
      message: "",
      type: "info",
    });
  };

  const closeModal = () => {
    setShowModal(false);
    resetForm();
  };

  return (
    <div className="p-6 bg-white dark:bg-[#1a1a1a] min-h-screen">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Send Notifications
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Send notifications to users
            </p>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            <FaBell /> New Notification
          </button>
        </div>

        {/* Info Card */}
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6 mb-6">
          <div className="flex gap-3">
            <FaBell className="text-blue-600 dark:text-blue-400 text-xl flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-blue-900 dark:text-blue-200 font-semibold mb-2">
                How to use notifications
              </h3>
              <ul className="text-blue-800 dark:text-blue-300 text-sm space-y-1">
                <li>
                  • Send notifications to individual users or all users at once
                </li>
                <li>
                  • Users will see notifications in their notification dropdown
                </li>
                <li>
                  • Choose notification type (info, success, warning, error) for
                  proper styling
                </li>
                <li>• Keep messages clear and concise</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white dark:bg-[#2a2a2a] rounded-lg p-6 shadow-md border border-gray-200 dark:border-[#3a3a3a]">
            <div className="text-center">
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">
                Total Users
              </p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">
                {users.length}
              </p>
            </div>
          </div>

          <div className="bg-white dark:bg-[#2a2a2a] rounded-lg p-6 shadow-md border border-gray-200 dark:border-[#3a3a3a]">
            <div className="text-center">
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">
                Admin Users
              </p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">
                {users.filter((u) => u.role === "admin").length}
              </p>
            </div>
          </div>

          <div className="bg-white dark:bg-[#2a2a2a] rounded-lg p-6 shadow-md border border-gray-200 dark:border-[#3a3a3a]">
            <div className="text-center">
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">
                Regular Users
              </p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white">
                {users.filter((u) => u.role === "user").length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-[#2a2a2a] rounded-lg p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Send Notification
              </h2>
              <button
                onClick={closeModal}
                className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
              >
                <FaTimes size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Send to All Checkbox */}
              <div className="flex items-center">
                <input
                  type="checkbox"
                  name="send_to_all"
                  checked={formData.send_to_all}
                  onChange={handleInputChange}
                  className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <label className="ml-2 text-gray-700 dark:text-gray-300 font-medium">
                  Send to all users
                </label>
              </div>

              {/* User Selection */}
              {!formData.send_to_all && (
                <div>
                  <label className="block text-gray-700 dark:text-gray-300 mb-2 font-medium">
                    Select User *
                  </label>
                  <select
                    name="user_id"
                    value={formData.user_id}
                    onChange={handleInputChange}
                    required={!formData.send_to_all}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-[#3a3a3a] rounded-lg bg-white dark:bg-[#1a1a1a] text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Choose a user...</option>
                    {Array.isArray(users) &&
                      users.map((user) => (
                        <option key={user.id} value={user.id}>
                          {user.name} ({user.email}) - {user.role}
                        </option>
                      ))}
                  </select>
                </div>
              )}

              {/* Notification Type */}
              <div>
                <label className="block text-gray-700 dark:text-gray-300 mb-2 font-medium">
                  Notification Type
                </label>
                <select
                  name="type"
                  value={formData.type}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-[#3a3a3a] rounded-lg bg-white dark:bg-[#1a1a1a] text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="info">Info (Blue)</option>
                  <option value="success">Success (Green)</option>
                  <option value="warning">Warning (Yellow)</option>
                  <option value="error">Error (Red)</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label className="block text-gray-700 dark:text-gray-300 mb-2 font-medium">
                  Message *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows="5"
                  className="w-full px-4 py-2 border border-gray-300 dark:border-[#3a3a3a] rounded-lg bg-white dark:bg-[#1a1a1a] text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter your notification message..."
                />
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  {formData.message.length} characters
                </p>
              </div>

              {/* Preview */}
              {formData.message && (
                <div className="border border-gray-300 dark:border-[#3a3a3a] rounded-lg p-4">
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                    Preview:
                  </p>
                  <div
                    className={`p-3 rounded-lg ${
                      formData.type === "info"
                        ? "bg-blue-50 dark:bg-blue-900/20 text-blue-900 dark:text-blue-200"
                        : formData.type === "success"
                        ? "bg-green-50 dark:bg-green-900/20 text-green-900 dark:text-green-200"
                        : formData.type === "warning"
                        ? "bg-yellow-50 dark:bg-yellow-900/20 text-yellow-900 dark:text-yellow-200"
                        : "bg-red-50 dark:bg-red-900/20 text-red-900 dark:text-red-200"
                    }`}
                  >
                    {formData.message}
                  </div>
                </div>
              )}

              {/* Buttons */}
              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 flex items-center justify-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium"
                >
                  <FaPaperPlane />
                  {loading ? "Sending..." : "Send Notification"}
                </button>
                <button
                  type="button"
                  onClick={closeModal}
                  className="flex-1 bg-gray-300 dark:bg-[#3a3a3a] text-gray-700 dark:text-gray-300 px-6 py-3 rounded-lg hover:bg-gray-400 dark:hover:bg-[#4a4a4a] transition-colors font-medium"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default NotificationManagement;
