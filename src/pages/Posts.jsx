import React, { useEffect, useState } from "react";
import { collection, getDocs, updateDoc, doc } from "firebase/firestore";
import { db } from "../config/firebase";
import { FaSearch } from "react-icons/fa";

export default function Posts() {
  const [lostItems, setLostItems] = useState([]);
  const [foundItems, setFoundItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchAllItems();
  }, []);

  const fetchAllItems = async () => {
    setLoading(true);
    try {
      const querySnapshot = await getDocs(collection(db, "items"));
      const allItems = querySnapshot.docs.map((docSnap) => ({
        id: docSnap.id,
        ...docSnap.data(),
      }));

      setLostItems(allItems.filter((item) => item.type === "Lost"));
      setFoundItems(allItems.filter((item) => item.type === "Found"));
    } catch (error) {
      console.error("Error fetching items:", error);
    } finally {
      setLoading(false);
    }
  };

  const markNotLegit = async (id) => {
    try {
      const itemRef = doc(db, "items", id);
      await updateDoc(itemRef, { status: "not active" });

      setLostItems((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status: "not active" } : item))
      );
      setFoundItems((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status: "not active" } : item))
      );
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

  const filterItems = (items) => {
    if (!searchTerm.trim()) return items;
    const term = searchTerm.toLowerCase();
    return items.filter(
      (item) =>
        item.title?.toLowerCase().includes(term) ||
        item.category?.toLowerCase().includes(term) ||
        item.description?.toLowerCase().includes(term) ||
        item.station?.toLowerCase().includes(term) ||
        item.postedBy?.toLowerCase().includes(term) ||
        item.status?.toLowerCase().includes(term)
    );
  };

  const renderTable = (items, title) => (
    <div className="mb-10">
      <h2 className="text-2xl font-bold mb-4">{title}</h2>
      {items.length === 0 ? (
        <p>No {title.toLowerCase()} items found.</p>
      ) : (
        <table className="min-w-full border border-gray-300 dark:border-gray-700">
          <thead>
            <tr className="bg-gray-200 dark:bg-gray-800">
              <th className="px-4 py-2 border">Image</th>
              <th className="px-4 py-2 border">Title</th>
              <th className="px-4 py-2 border">Category</th>
              <th className="px-4 py-2 border">Description</th>
              <th className="px-4 py-2 border">Station</th>
              <th className="px-4 py-2 border">Date</th>
              <th className="px-4 py-2 border">Posted By</th>
              <th className="px-4 py-2 border">Status</th>
              <th className="px-4 py-2 border">Action</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id} className="hover:bg-gray-100 dark:hover:bg-gray-700">
                <td className="px-4 py-2 border">
                  <img
                    src={item.photoUrl}
                    alt={item.title}
                    className="w-16 h-16 object-cover rounded"
                  />
                </td>
                <td className="px-4 py-2 border">{item.title}</td>
                <td className="px-4 py-2 border">{item.category}</td>
                <td className="px-4 py-2 border">{item.description}</td>
                <td className="px-4 py-2 border">{item.station}</td>
                <td className="px-4 py-2 border">{item.date}</td>
                <td className="px-4 py-2 border">{item.postedBy}</td>
                <td
                  className={`px-4 py-2 border font-bold ${
                    item.status === "not active" ? "text-red-500" : "text-green-500"
                  }`}
                >
                  {item.status}
                </td>
                <td className="px-4 py-2 border">
                  {item.status !== "not active" && (
                    <button
                      onClick={() => markNotLegit(item.id)}
                      className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                    >
                      Mark Not Legit
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );

  return (
    <div className="p-6 text-gray-900 dark:text-gray-100">
      <h1 className="text-3xl font-bold mb-6">All Posts - Lost & Found</h1>

      {/* Search bar */}
      <div className="max-w-md mb-6 relative">
        <input
          type="text"
          placeholder="Search by title, category, station, posted by..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 rounded-xl shadow-md border border-gray-300 dark:border-gray-700 bg-white/70 dark:bg-gray-800/70 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <>
          {renderTable(filterItems(lostItems), "Lost Items")}
          {renderTable(filterItems(foundItems), "Found Items")}
        </>
      )}
    </div>
  );
}
  