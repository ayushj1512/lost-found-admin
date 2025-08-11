import React, { useEffect, useState } from "react";
import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore";
import { db } from "../config/firebase";

export default function Settings() {
  const [theme, setTheme] = useState("light");
  const [storedPin, setStoredPin] = useState(null);
  const [currentPinInput, setCurrentPinInput] = useState("");
  const [newPin, setNewPin] = useState("");
  const [confirmPin, setConfirmPin] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const storedTheme = localStorage.getItem("theme") || "light";
    setTheme(storedTheme);
    document.documentElement.classList.toggle("dark", storedTheme === "dark");
    fetchPin();
  }, []);

  const fetchPin = async () => {
    try {
      const docRef = doc(db, "settings", "security");
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setStoredPin(docSnap.data().pin);
      } else {
        setStoredPin("");
      }
    } catch (error) {
      console.error("Error fetching PIN:", error);
      setMessage("Error fetching PIN.");
    }
  };

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  };

  const handleSetOrChangePin = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!newPin || !confirmPin) {
      setMessage("Please fill in all fields.");
      return;
    }
    if (newPin !== confirmPin) {
      setMessage("PINs do not match.");
      return;
    }

    try {
      const docRef = doc(db, "settings", "security");

      if (storedPin === "") {
        await setDoc(docRef, { pin: newPin });
        setMessage("PIN created successfully.");
      } else {
        if (currentPinInput !== storedPin) {
          setMessage("Current PIN is incorrect.");
          return;
        }
        await updateDoc(docRef, { pin: newPin });
        setMessage("PIN updated successfully.");
      }

      setStoredPin(newPin);
      setCurrentPinInput("");
      setNewPin("");
      setConfirmPin("");
    } catch (error) {
      console.error("Error saving PIN:", error);
      setMessage("Error saving PIN.");
    }
  };

  const inputClass =
    "w-full border px-3 py-2 rounded outline-none transition-colors " +
    "bg-white dark:bg-gray-800 " +
    "text-gray-900 dark:text-gray-100 " +
    "border-gray-300 dark:border-gray-600 " +
    "placeholder-gray-500 dark:placeholder-gray-400 " +
    "focus:border-blue-500 dark:focus:border-blue-400";

  return (
    <div className="p-6 text-gray-900 dark:text-gray-100 transition-colors duration-300">
      <h1 className="text-3xl font-bold mb-6">Settings</h1>

      {/* Theme Switcher */}
      <div className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Theme</h2>
        <button
          onClick={toggleTheme}
          className="px-4 py-2 rounded bg-blue-500 text-white hover:bg-blue-600 transition-colors"
        >
          Switch to {theme === "light" ? "Dark" : "Light"} Mode
        </button>
      </div>

      {/* PIN Form */}
      <div>
        <h2 className="text-2xl font-semibold mb-4">
          {storedPin === "" ? "Set PIN" : "Change PIN"}
        </h2>
        <form onSubmit={handleSetOrChangePin} className="max-w-sm space-y-4">
          {storedPin !== "" && (
            <input
              type="password"
              placeholder="Current PIN"
              value={currentPinInput}
              onChange={(e) => setCurrentPinInput(e.target.value)}
              className={inputClass}
            />
          )}
          <input
            type="password"
            placeholder="New PIN"
            value={newPin}
            onChange={(e) => setNewPin(e.target.value)}
            className={inputClass}
          />
          <input
            type="password"
            placeholder="Confirm New PIN"
            value={confirmPin}
            onChange={(e) => setConfirmPin(e.target.value)}
            className={inputClass}
          />
          <button
            type="submit"
            className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600 transition-colors"
          >
            {storedPin === "" ? "Set PIN" : "Change PIN"}
          </button>
        </form>
        {message && (
          <p
            className={`mt-4 text-sm ${
              message.toLowerCase().includes("success")
                ? "text-green-500"
                : "text-red-500"
            }`}
          >
            {message}
          </p>
        )}
      </div>
    </div>
  );
}
