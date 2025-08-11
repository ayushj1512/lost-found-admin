import React, { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../config/firebase";

export default function Dashboard() {
  const [totalUsers, setTotalUsers] = useState(0);
  const [totalFound, setTotalFound] = useState(0);
  const [totalLost, setTotalLost] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      // Fetch Users
      const usersSnapshot = await getDocs(collection(db, "users"));
      setTotalUsers(usersSnapshot.size);

      // Fetch Items
      const itemsSnapshot = await getDocs(collection(db, "items"));
      let foundCount = 0;
      let lostCount = 0;

      itemsSnapshot.forEach((doc) => {
        const data = doc.data();
        if (data.type === "Found") foundCount++;
        if (data.type === "Lost") lostCount++;
      });

      setTotalFound(foundCount);
      setTotalLost(lostCount);
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 text-gray-900 dark:text-gray-100">
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

      {loading ? (
        <p>Loading dashboard data...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6 text-center">
            <h2 className="text-xl font-semibold">Total Users</h2>
            <p className="text-4xl font-bold mt-2">{totalUsers}</p>
          </div>
          <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6 text-center">
            <h2 className="text-xl font-semibold">Found Products</h2>
            <p className="text-4xl font-bold mt-2 text-green-500">{totalFound}</p>
          </div>
          <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6 text-center">
            <h2 className="text-xl font-semibold">Lost Products</h2>
            <p className="text-4xl font-bold mt-2 text-red-500">{totalLost}</p>
          </div>
        </div>
      )}
    </div>
  );
}
