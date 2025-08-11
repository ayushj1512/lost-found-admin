import React, { useEffect, useState } from "react";
import {
  FaEnvelope,
  FaPhone,
  FaVenusMars,
  FaCalendarAlt,
  FaUser,
  FaSort,
  FaSortUp,
  FaSortDown,
  FaSearch,
} from "react-icons/fa";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../config/firebase";

export default function UsersList() {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "users"));
        const fetchedUsers = querySnapshot.docs.map((doc) => {
          const data = doc.data();
          return {
            id: doc.id,
            ...data,
            createdAt: data.createdAt?.toDate ? data.createdAt.toDate() : new Date(),
          };
        });
        setUsers(fetchedUsers);
        setFilteredUsers(fetchedUsers);
      } catch (error) {
        console.error("Error fetching users:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const handleSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });

    const sortedData = [...filteredUsers].sort((a, b) => {
      if (a[key] < b[key]) return direction === "asc" ? -1 : 1;
      if (a[key] > b[key]) return direction === "asc" ? 1 : -1;
      return 0;
    });

    setFilteredUsers(sortedData);
  };

  const renderSortIcon = (key) => {
    if (sortConfig.key !== key) return <FaSort className="inline ml-1 text-gray-500" />;
    return sortConfig.direction === "asc" ? (
      <FaSortUp className="inline ml-1 text-gray-500" />
    ) : (
      <FaSortDown className="inline ml-1 text-gray-500" />
    );
  };

  const handleSearch = (value) => {
    setSearchTerm(value);
    if (!value.trim()) {
      setFilteredUsers(users);
      return;
    }
    const term = value.toLowerCase();
    const filtered = users.filter(
      (u) =>
        u.name?.toLowerCase().includes(term) ||
        u.email?.toLowerCase().includes(term) ||
        u.phone?.toLowerCase().includes(term) ||
        u.gender?.toLowerCase().includes(term)
    );
    setFilteredUsers(filtered);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen text-gray-600 dark:text-gray-300">
        Loading users...
      </div>
    );
  }

  if (!filteredUsers.length) {
    return (
      <div className="flex items-center justify-center min-h-screen text-gray-600 dark:text-gray-300">
        No users found.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-300 dark:from-gray-900 dark:to-gray-800 p-6">
      <h1 className="text-3xl font-bold text-center mb-8 text-gray-900 dark:text-gray-100">
        Registered Users
      </h1>

      {/* Search Bar */}
      <div className="max-w-md mx-auto mb-6 relative">
        <input
          type="text"
          placeholder="Search by name, email, phone, or gender..."
          value={searchTerm}
          onChange={(e) => handleSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2 rounded-xl shadow-md border border-gray-300 dark:border-gray-700 bg-white/70 dark:bg-gray-800/70 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" />
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-xl shadow-lg border border-white/20 backdrop-blur-lg bg-white/30 dark:bg-gray-800/40">
        <table className="min-w-full text-left text-sm text-gray-800 dark:text-gray-100">
          <thead className="bg-gray-200/60 dark:bg-gray-700/60 text-gray-900 dark:text-gray-100 uppercase text-xs tracking-wider">
            <tr>
              <th className="px-6 py-3 cursor-pointer" onClick={() => handleSort("name")}>
                Name {renderSortIcon("name")}
              </th>
              <th className="px-6 py-3 cursor-pointer" onClick={() => handleSort("email")}>
                Email {renderSortIcon("email")}
              </th>
              <th className="px-6 py-3 cursor-pointer" onClick={() => handleSort("phone")}>
                Phone {renderSortIcon("phone")}
              </th>
              <th className="px-6 py-3 cursor-pointer" onClick={() => handleSort("gender")}>
                Gender {renderSortIcon("gender")}
              </th>
              <th className="px-6 py-3 cursor-pointer" onClick={() => handleSort("createdAt")}>
                Joined {renderSortIcon("createdAt")}
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((user, idx) => (
              <tr
                key={user.id}
                className={`hover:bg-gray-100/60 dark:hover:bg-gray-700/60 transition ${
                  idx % 2 === 0
                    ? "bg-gray-50/50 dark:bg-gray-800/50"
                    : "bg-white/20 dark:bg-gray-700/40"
                }`}
              >
                <td className="px-6 py-4 font-medium flex items-center gap-2">
                  <FaUser className="text-blue-500" />
                  <span>{user.name}</span>
                </td>
                <td className="px-6 py-4 break-all">
                  <div className="flex items-center gap-2">
                    <FaEnvelope className="text-blue-400" />
                    <span>{user.email}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <FaPhone className="text-green-500" />
                    <span>{user.phone}</span>
                  </div>
                </td>
                <td className="px-6 py-4 capitalize">
                  <div className="flex items-center gap-2">
                    <FaVenusMars className="text-pink-500" />
                    <span>{user.gender}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <FaCalendarAlt className="text-yellow-500" />
                    <span>{user.createdAt.toLocaleDateString()}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
