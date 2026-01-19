import { useState } from "react";
import { FaPhoneAlt } from "react-icons/fa"; // phone icon

function MainPage() {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    members: "",
    place: "",
    pickupDate: "",
    dropDate: "",
    pickupLocation: "",
    contact: "",
    email: "",
  });

  const [submitted, setSubmitted] = useState(false); // track submission

  // Update form data on change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Send form data to backend
      const response = await fetch("http://localhost:5000/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        console.log("Booking saved!");

        // Show success message
        setSubmitted(true);

        // Reset form
        setFormData({
          name: "",
          age: "",
          members: "",
          place: "",
          pickupDate: "",
          dropDate: "",
          pickupLocation: "",
          contact: "",
          email: "",
        });

        // Hide success after 5 seconds
        setTimeout(() => setSubmitted(false), 5000);
      } else {
        console.error("Failed to save booking");
      }
    } catch (error) {
      console.error("Error submitting booking:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-16 px-4">
      <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6 text-center">
        Book Your Trip with <span className="text-indigo-600">PSN Travels</span>
      </h1>
      <p className="text-gray-600 text-center mb-12 max-w-2xl">
        Fill out the form below and let us handle your travel plans smoothly and safely. We provide personalized trips for your comfort.
      </p>

      {submitted && (
        <div className="flex items-center gap-4 bg-green-100 border border-green-400 text-green-700 px-6 py-4 rounded-xl mb-6 animate-fade-in">
          <FaPhoneAlt className="text-2xl" />
          <p className="text-lg">
            Thank you! You will get a call shortly from our team.
          </p>
        </div>
      )}

      <form
        className="w-full max-w-4xl bg-white shadow-lg rounded-3xl p-8 md:p-12 space-y-6"
        onSubmit={handleSubmit}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Full Name"
            className="border border-gray-300 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full"
            required
          />
          <input
            type="number"
            name="age"
            value={formData.age}
            onChange={handleChange}
            placeholder="Age"
            className="border border-gray-300 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full"
            required
          />
          <input
            type="number"
            name="members"
            value={formData.members}
            onChange={handleChange}
            placeholder="Number of Members"
            className="border border-gray-300 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full"
            required
          />
          <input
            type="text"
            name="place"
            value={formData.place}
            onChange={handleChange}
            placeholder="Destination Place"
            className="border border-gray-300 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full"
            required
          />

          {/* Pickup Date */}
          <div className="flex flex-col">
            <label htmlFor="pickupDate" className="mb-2 font-medium text-gray-700">
              Pickup Date
            </label>
            <input
              type="date"
              name="pickupDate"
              id="pickupDate"
              value={formData.pickupDate}
              onChange={handleChange}
              className="border border-gray-300 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full"
              required
            />
          </div>

          {/* Drop Date */}
          <div className="flex flex-col">
            <label htmlFor="dropDate" className="mb-2 font-medium text-gray-700">
              Drop Date
            </label>
            <input
              type="date"
              name="dropDate"
              id="dropDate"
              value={formData.dropDate}
              onChange={handleChange}
              className="border border-gray-300 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full"
              required
            />
          </div>

          <input
            type="text"
            name="pickupLocation"
            value={formData.pickupLocation}
            onChange={handleChange}
            placeholder="Pickup Location"
            className="border border-gray-300 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full"
            required
          />
          <input
            type="tel"
            name="contact"
            value={formData.contact}
            onChange={handleChange}
            placeholder="Contact Number"
            className="border border-gray-300 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full"
            required
          />
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email Address"
            className="border border-gray-300 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full md:col-span-2"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-lg font-semibold rounded-xl p-4 shadow-lg transition-transform transform hover:scale-105"
        >
          Submit Booking
        </button>
      </form>
    </div>
  );
}

export default MainPage;
