import { useEffect, useState } from "react";
import LoginForm from "./components/LoginForm";
import RegisterForm from "./components/RegisterForm";
import ProfileCard from "./components/ProfileCard";
import MessageBox from "./components/MessageBox";

const API_BASE = "/api/v1/users";

export default function App() {
  const [activeTab, setActiveTab] = useState("login");

  const [currentUser, setCurrentUser] = useState(null);

  const [message, setMessage] = useState({
    type: "",
    text: "",
  });

  const [loading, setLoading] = useState(false);

  const getCurrentUser = async () => {
    try {
      const res = await fetch(`${API_BASE}/current-user`, {
        credentials: "include",
      });

      const data = await res.json();

      if (data.success) {
        setCurrentUser(data.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getCurrentUser();
  }, []);


    const handleRegister = async (formData) => {
    setLoading(true);
    setMessage({ type: "", text: "" });

    try {
      const res = await fetch(`${API_BASE}/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.success) {
        setMessage({
          type: "success",
          text: "Registration successful 🎉",
        });

        setActiveTab("login");
      } else {
        setMessage({
          type: "error",
          text: data.message,
        });
      }
    } catch (error) {
      setMessage({
        type: "error",
        text: "Something went wrong",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (formData) => {
    setLoading(true);
    setMessage({ type: "", text: "" });

    try {
      const res = await fetch(`${API_BASE}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.success) {
        setMessage({
          type: "success",
          text: "Login successful 🚀",
        });

        getCurrentUser();
      } else {
        setMessage({
          type: "error",
          text: data.message,
        });
      }
    } catch (error) {
      setMessage({
        type: "error",
        text: "Something went wrong",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    setLoading(true);

    try {
      const res = await fetch(`${API_BASE}/logout`, {
        method: "POST",
        credentials: "include",
      });

      const data = await res.json();

      if (data.success) {
        setCurrentUser(null);

        setMessage({
          type: "success",
          text: "Logged out successfully 👋",
        });
      }
    } catch (error) {
      setMessage({
        type: "error",
        text: "Logout failed",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl">
        <h1 className="text-3xl font-bold text-center mb-2">
          Auth System
        </h1>


        <MessageBox message={message} />

        {currentUser ? (
          <ProfileCard
            currentUser={currentUser}
            handleLogout={handleLogout}
            loading={loading}
          />
        ) : (
          <>
            <div className="flex bg-slate-800 rounded-xl p-1 mb-6">
              <button
                onClick={() => setActiveTab("login")}
                className={`w-1/2 py-2 rounded-lg font-medium transition-all ${
                  activeTab === "login"
                    ? "bg-indigo-500"
                    : "text-slate-400"
                }`}
              >
                Login
              </button>

              <button
                onClick={() => setActiveTab("register")}
                className={`w-1/2 py-2 rounded-lg font-medium transition-all ${
                  activeTab === "register"
                    ? "bg-indigo-500"
                    : "text-slate-400"
                }`}
              >
                Register
              </button>
            </div>

            {activeTab === "login" ? (
              <LoginForm
                handleLogin={handleLogin}
                loading={loading}
              />
            ) : (
              <RegisterForm
                handleRegister={handleRegister}
                loading={loading}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}