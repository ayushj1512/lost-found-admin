import React from "react";
import Sidebar from "./Sidebar";

export default function Layout({ children, setAuth }) {
  return (
    <div className="flex">
      <Sidebar setAuth={setAuth} />
      <main className="flex-1 bg-gray-50 dark:bg-gray-900 min-h-screen p-6">
        {children}
      </main>
    </div>
  );
}
