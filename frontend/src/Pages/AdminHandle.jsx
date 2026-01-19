import React, { useEffect, useState } from "react";
import { Phone } from "lucide-react"; // Lucide icon

const AdminHandle = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortOrder, setSortOrder] = useState("newest"); // "newest" or "oldest"

  // Fetch bookings from backend
  const fetchBookings = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/bookings");
      if (!response.ok) throw new Error("Failed to fetch bookings");

      const data = await response.json();
      setBookings(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  // Sort bookings based on created_at
  const sortedBookings = [...bookings].sort((a, b) => {
    if (sortOrder === "newest") {
      return new Date(b.created_at) - new Date(a.created_at);
    } else {
      return new Date(a.created_at) - new Date(b.created_at);
    }
  });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <p className="text-gray-600 text-lg">Loading bookings...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
        All Bookings
      </h1>

      {/* Sort Options */}
      <div className="mb-6 text-center">
        <label className="mr-2 font-semibold">Sort by:</label>
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="border rounded px-3 py-1"
        >
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
        </select>
      </div>

      {/* Contact List Block */}
      <div className="mb-6 p-4 bg-white shadow-md rounded-xl">
        <h2 className="text-xl font-semibold mb-3 text-gray-700 text-center">
          Quick Contacts
        </h2>
        <div className="flex flex-wrap gap-4 justify-center">
          {sortedBookings.map((b) => (
            <div
              key={b.id}
              className="flex items-center gap-2 bg-indigo-50 px-4 py-2 rounded-lg shadow hover:bg-indigo-100 transition-colors"
            >
              <Phone className="text-indigo-600 w-5 h-5" />
              <span className="font-medium">{b.name}</span>
              <span className="text-gray-600">{b.contact}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Full Table */}
      {bookings.length === 0 ? (
        <p className="text-center text-gray-600 mt-10">No bookings found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white shadow-md rounded-xl overflow-hidden">
            <thead className="bg-indigo-600 text-white">
              <tr>
                <th className="py-3 px-4 text-left">ID</th>
                <th className="py-3 px-4 text-left">Name</th>
                <th className="py-3 px-4 text-left">Age</th>
                <th className="py-3 px-4 text-left">Members</th>
                <th className="py-3 px-4 text-left">Place</th>
                <th className="py-3 px-4 text-left">Pickup Date</th>
                <th className="py-3 px-4 text-left">Drop Date</th>
                <th className="py-3 px-4 text-left">Pickup Location</th>
                <th className="py-3 px-4 text-left">Contact</th>
                <th className="py-3 px-4 text-left">Email</th>
                <th className="py-3 px-4 text-left">Created At</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {sortedBookings.map((b) => (
                <tr
                  key={b.id}
                  className="hover:bg-gray-100 transition-colors border-b border-black"
                >
                  <td className="py-3 px-4">{b.id}</td>
                  <td className="py-3 px-4">{b.name}</td>
                  <td className="py-3 px-4">{b.age}</td>
                  <td className="py-3 px-4">{b.members}</td>
                  <td className="py-3 px-4">{b.place}</td>
                  <td className="py-3 px-4">
                    {new Date(b.pickup_date).toLocaleDateString()}
                  </td>
                  <td className="py-3 px-4">
                    {new Date(b.drop_date).toLocaleDateString()}
                  </td>
                  <td className="py-3 px-4">{b.pickup_location}</td>
                  <td className="py-3 px-4">{b.contact}</td>
                  <td className="py-3 px-4">{b.email}</td>
                  <td className="py-3 px-4">
                    {new Date(b.created_at).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminHandle;
