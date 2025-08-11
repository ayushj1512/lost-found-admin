import React, { useState } from "react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db, auth } from "../config/firebase";

export default function PostItem() {
  const [formData, setFormData] = useState({
    category: "Clothing",
    date: "",
    description: "",
    photoUrl: "",
    postedBy: "Admin",
    station: "",
    status: "open",
    title: "",
    trainNumber: "",
    type: "Found",
  });
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Cloudinary upload widget
  const handleImageUpload = () => {
    if (!window.cloudinary) {
      alert("Cloudinary widget not loaded");
      return;
    }
    window.cloudinary.openUploadWidget(
      {
        cloudName: process.env.REACT_APP_CLOUDINARY_CLOUD_NAME,
        uploadPreset: "unsigned_preset", // Create in Cloudinary dashboard
        sources: ["local", "camera", "url"],
        multiple: false,
        folder: "lost_and_found",
        cropping: true,
        resourceType: "image",
      },
      (error, result) => {
        if (!error && result && result.event === "success") {
          setFormData((prev) => ({
            ...prev,
            photoUrl: result.info.secure_url,
          }));
        }
      }
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMsg("");
    setErrorMsg("");

    try {
      const user = auth.currentUser;
      await addDoc(collection(db, "items"), {
        ...formData,
        uid: user ? user.uid : "Admin",
        timest: serverTimestamp(),
      });
      setSuccessMsg("Item posted successfully!");
      setFormData({
        category: "Clothing",
        date: "",
        description: "",
        photoUrl: "",
        postedBy: "Admin",
        station: "",
        status: "open",
        title: "",
        trainNumber: "",
        type: "Found",
      });
    } catch (error) {
      setErrorMsg("Error posting item: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-2xl mx-auto text-gray-900 dark:text-gray-100">
      <h1 className="text-3xl font-bold mb-6">Post an Item</h1>

      {successMsg && (
        <div className="mb-4 p-3 bg-green-100 text-green-800 rounded">{successMsg}</div>
      )}
      {errorMsg && (
        <div className="mb-4 p-3 bg-red-100 text-red-800 rounded">{errorMsg}</div>
      )}

      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6 space-y-4"
      >
        <div>
          <label className="block mb-1 font-semibold">Title</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            className="w-full p-2 border rounded bg-gray-50 dark:bg-gray-700"
          />
        </div>

        <div>
          <label className="block mb-1 font-semibold">Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
            className="w-full p-2 border rounded bg-gray-50 dark:bg-gray-700"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block mb-1 font-semibold">Category</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full p-2 border rounded bg-gray-50 dark:bg-gray-700"
            >
              <option>Clothing</option>
              <option>Electronics</option>
              <option>Documents</option>
              <option>Accessories</option>
              <option>Others</option>
            </select>
          </div>

          <div>
            <label className="block mb-1 font-semibold">Type</label>
            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
              className="w-full p-2 border rounded bg-gray-50 dark:bg-gray-700"
            >
              <option>Found</option>
              <option>Lost</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block mb-1 font-semibold">Date</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
              className="w-full p-2 border rounded bg-gray-50 dark:bg-gray-700"
            />
          </div>
          <div>
            <label className="block mb-1 font-semibold">Train Number</label>
            <input
              type="text"
              name="trainNumber"
              value={formData.trainNumber}
              onChange={handleChange}
              className="w-full p-2 border rounded bg-gray-50 dark:bg-gray-700"
            />
          </div>
        </div>

        <div>
          <label className="block mb-1 font-semibold">Station</label>
          <input
            type="text"
            name="station"
            value={formData.station}
            onChange={handleChange}
            className="w-full p-2 border rounded bg-gray-50 dark:bg-gray-700"
          />
        </div>

        {/* Cloudinary Upload */}
        <div>
          <label className="block mb-1 font-semibold">Photo</label>
          {formData.photoUrl ? (
            <div className="flex flex-col gap-2">
              <img
                src={formData.photoUrl}
                alt="Uploaded"
                className="w-40 h-40 object-cover rounded-lg shadow"
              />
              <button
                type="button"
                onClick={handleImageUpload}
                className="px-3 py-1 bg-gray-500 text-white rounded hover:bg-gray-600"
              >
                Change Image
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={handleImageUpload}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Upload Image
            </button>
          )}
        </div>

        <div>
          <label className="block mb-1 font-semibold">Posted By</label>
          <input
            type="text"
            name="postedBy"
            value={formData.postedBy}
            onChange={handleChange}
            className="w-full p-2 border rounded bg-gray-50 dark:bg-gray-700"
          />
        </div>

        <div>
          <label className="block mb-1 font-semibold">Status</label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full p-2 border rounded bg-gray-50 dark:bg-gray-700"
          >
            <option>open</option>
            <option>not active</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold"
        >
          {loading ? "Posting..." : "Post Item"}
        </button>
      </form>
    </div>
  );
}
