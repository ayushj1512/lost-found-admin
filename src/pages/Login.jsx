import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../config/firebase";

export default function Login({ setAuth }) {
  const [pin, setPin] = useState("");
  const [storedPin, setStoredPin] = useState(null); // null = loading
  const [error, setError] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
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
        alert("Error fetching PIN from server.");
      }
    };
    fetchPin();
  }, []);

  const handleLogin = () => {
    if (pin === storedPin) {
      setAuth(true);
      navigate("/dashboard");
    } else {
      setError(true);
      setTimeout(() => setError(false), 500);
      setPin("");
    }
  };

  const handleKeyPress = (key) => {
    if (key === "←") {
      setPin((prev) => prev.slice(0, -1));
    } else if (/^\d$/.test(key) && pin.length < 4) {
      setPin((prev) => prev + key);
    }
  };

  const renderPinDots = () => (
    <div className="flex justify-center gap-3 mb-4">
      {[0, 1, 2, 3].map((i) => (
        <div
          key={i}
          className={`w-4 h-4 rounded-full transition-all duration-200 ${
            pin.length > i
              ? "bg-blue-500 scale-110"
              : "bg-gray-300 dark:bg-gray-600"
          }`}
        />
      ))}
    </div>
  );

  const renderKeyboard = () => (
    <div className="grid grid-cols-3 gap-3 max-w-xs mx-auto mt-4">
      {[..."123456789", "0", "←"].map((key) => (
        <button
          key={key}
          onClick={() => handleKeyPress(key)}
          className="bg-gray-200 dark:bg-gray-700 py-4 rounded-xl text-lg font-bold hover:bg-gray-300 dark:hover:bg-gray-600 active:scale-95 transition-transform"
        >
          {key}
        </button>
      ))}
    </div>
  );

  if (storedPin === null) {
    return (
      <div className="flex h-screen items-center justify-center bg-gray-100 dark:bg-gray-900">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="flex h-screen items-center justify-center bg-gradient-to-br from-gray-100 to-gray-300 dark:from-gray-900 dark:to-gray-800">
      <div
        className={`backdrop-blur-lg bg-white/30 dark:bg-gray-800/40 p-8 rounded-2xl shadow-xl w-80 border border-white/20 transition-transform ${
          error ? "animate-shake" : ""
        }`}
      >
        <h1 className="text-2xl font-bold mb-6 text-gray-900 dark:text-gray-100 text-center">
          Admin Login
        </h1>

        {renderPinDots()}

        {renderKeyboard()}

        <button
          onClick={handleLogin}
          className="bg-blue-500 text-white px-4 py-2 rounded-xl hover:bg-blue-600 active:scale-95 w-full mt-6 transition-all"
        >
          Login
        </button>
      </div>

      {/* Shake animation */}
      <style>
        {`
          @keyframes shake {
            0%, 100% { transform: translateX(0); }
            20%, 60% { transform: translateX(-6px); }
            40%, 80% { transform: translateX(6px); }
          }
          .animate-shake {
            animation: shake 0.4s ease-in-out;
          }
        `}
      </style>
    </div>
  );
}
