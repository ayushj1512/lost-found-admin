import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  MdDashboard,
  MdSearch,
  MdPostAdd,
  MdSettings,
  MdInventory2,
  MdMenu,
  MdClose,
  MdPeople,
  MdAddCircleOutline,
  MdExpandLess,
  MdExpandMore,
  MdDarkMode,
  MdLightMode,
  MdLogout,
} from "react-icons/md";

export default function Sidebar({ setAuth }) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [theme, setTheme] = useState("light");
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const storedTheme = localStorage.getItem("theme") || "light";
    setTheme(storedTheme);
    document.documentElement.classList.toggle("dark", storedTheme === "dark");
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  };

  const handleLogout = () => {
    setAuth(false);
    navigate("/");
  };

  const menuItems = [
    { name: "Dashboard", path: "/dashboard", icon: <MdDashboard size={22} /> },
    { name: "Found", path: "/found", icon: <MdInventory2 size={22} /> },
    { name: "Lost", path: "/lost", icon: <MdSearch size={22} /> },
    {
      name: "Posts",
      icon: <MdPostAdd size={22} />,
      children: [
        { name: "Manage Posts", path: "/posts" },
        { name: "Post Item", path: "/post-item", icon: <MdAddCircleOutline size={18} /> },
      ],
    },
    { name: "Users", path: "/users", icon: <MdPeople size={22} /> },
    { name: "Settings", path: "/settings", icon: <MdSettings size={22} /> },
  ];

  const renderMenuItem = (item) => {
    const isActive = location.pathname === item.path;
    return (
      <Link
        key={item.name}
        to={item.path}
        className={`group flex items-center gap-3 px-4 py-3 transition-all duration-200 relative
          ${
            isActive
              ? "bg-gradient-to-r from-blue-100 dark:from-blue-900 text-blue-700 dark:text-blue-300 font-semibold border-l-4 border-blue-500"
              : "text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
          }
        `}
        title={isCollapsed ? item.name : ""}
      >
        <span
          className={`flex-shrink-0 ${
            isActive ? "text-blue-500" : "text-gray-500 group-hover:text-blue-500"
          }`}
        >
          {item.icon}
        </span>
        {!isCollapsed && <span className="whitespace-nowrap">{item.name}</span>}
      </Link>
    );
  };

  const renderDropdown = (item) => {
    const isOpen = openDropdown === item.name;
    return (
      <div key={item.name}>
        <button
          onClick={() => setOpenDropdown(isOpen ? null : item.name)}
          className={`w-full flex items-center justify-between px-4 py-3 transition-all duration-200
            ${isOpen ? "bg-gray-100 dark:bg-gray-700" : "hover:bg-gray-100 dark:hover:bg-gray-700"}
          `}
          title={isCollapsed ? item.name : ""}
          type="button"
        >
          <div className="flex items-center gap-3">
            <span className="text-gray-500">{item.icon}</span>
            {!isCollapsed && (
              <span className="text-gray-800 dark:text-gray-100">{item.name}</span>
            )}
          </div>
          {!isCollapsed &&
            (isOpen ? (
              <MdExpandLess size={20} className="text-gray-500" />
            ) : (
              <MdExpandMore size={20} className="text-gray-500" />
            ))}
        </button>

        <div
          className={`transition-all duration-300 overflow-hidden ${
            isOpen ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          {!isCollapsed && (
            <div className="ml-8 space-y-1 py-1">
              {item.children.map((child) => renderMenuItem(child))}
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div
      className={`backdrop-blur-md bg-white/80 dark:bg-gray-900/80 h-screen shadow-xl transition-all duration-300 border-r border-gray-200 dark:border-gray-700
        ${isCollapsed ? "w-16" : "w-64"}
        flex flex-col`}
    >
      {/* Top Section */}
      <div className="flex items-center justify-between px-4 py-4 border-b border-gray-200 dark:border-gray-700">
        {!isCollapsed && (
          <span className="text-lg font-bold tracking-wide text-gray-800 dark:text-gray-100">
            🚆 Admin Panel
          </span>
        )}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 transition-colors"
          aria-label={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
        >
          {isCollapsed ? <MdMenu size={22} /> : <MdClose size={22} />}
        </button>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 overflow-y-auto py-4">
        {menuItems.map((item) =>
          item.children ? renderDropdown(item) : renderMenuItem(item)
        )}
      </nav>

      {/* Bottom Section */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-700 space-y-2">
        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="flex items-center gap-3 w-full px-3 py-2 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-200 transition-colors"
          aria-label="Toggle Theme"
          type="button"
        >
          {theme === "light" ? (
            <MdDarkMode size={20} />
          ) : (
            <MdLightMode size={20} />
          )}
          {!isCollapsed && <span>Switch to {theme === "light" ? "Dark" : "Light"} Mode</span>}
        </button>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full px-3 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white transition-colors"
          aria-label="Logout"
          type="button"
        >
          <MdLogout size={20} />
          {!isCollapsed && <span>Logout</span>}
        </button>
      </div>
    </div>
  );
}
