import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";

function ResetPassword() {
  const { token } = useParams();
  const navigateTo = useNavigate();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isDark, setIsDark] = useState(true);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

 
  const [stars] = useState(() =>
    [...Array(40)].map(() => ({
      top: Math.random() * 100,
      left: Math.random() * 100,
    }))
  );

  // Load theme
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light") setIsDark(false);
  }, []);

  // Save theme
  useEffect(() => {
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  const handleResetPassword = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      return toast.error("Passwords do not match");
    }

    setLoading(true);

    try {
      const res = await axios.put(
        `http://localhost:4000/api/v1/user/password/reset/${token}`,
        { password, confirmPassword },
        {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
      );

      toast.success("Password updated successfully! Please login.");
      navigateTo("/login");
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Error resetting password"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={`min-h-screen flex items-center justify-center transition-all duration-700 relative overflow-hidden ${
        isDark
          ? "bg-gray-900"
          : "bg-gradient-to-br from-blue-200 via-blue-100 to-white"
      }`}
    >
      {/* 🌙 Toggle */}
      <div
        onClick={() => setIsDark(!isDark)}
        className="absolute top-5 right-5 text-3xl cursor-pointer z-50"
      >
        {isDark ? "🌙" : "☀️"}
      </div>

    
      {isDark && (
        <div className="absolute inset-0">
          {stars.map((star, i) => (
            <span
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
              style={{
                top: `${star.top}%`,
                left: `${star.left}%`,
              }}
            />
          ))}
        </div>
      )}

     
      <div
        className={`absolute top-10 left-10 w-16 h-16 rounded-full ${
          isDark
            ? "bg-gray-300 shadow-[0_0_40px_10px_rgba(255,255,255,0.3)]"
            : "bg-yellow-400 shadow-[0_0_50px_15px_rgba(255,200,0,0.6)]"
        }`}
      />

     
      {!isDark && (
        <>
          <div className="absolute top-20 left-20 w-32 h-16 bg-white rounded-full opacity-70 blur-md"></div>
          <div className="absolute top-32 right-20 w-40 h-20 bg-white rounded-full opacity-60 blur-md"></div>
        </>
      )}

      {/* 💎 Card */}
      <div
        className={`relative z-10 w-full max-w-md p-8 rounded-2xl shadow-2xl backdrop-blur-lg border ${
          isDark
            ? "bg-gray-800/80 border-gray-700 text-white"
            : "bg-white/80 border-gray-200 text-gray-800"
        }`}
      >
        <div className="text-center mb-6">
          <h2 className="text-3xl font-bold">Reset Password 🔑</h2>
          <p className="text-sm opacity-70">
            Enter your new password below
          </p>
        </div>

       <form className="space-y-5" onSubmit={handleResetPassword}>
  
  {/* New Password */}
  <input
    type="text"
    placeholder="New Password"
    value={password}
    required
    onChange={(e) => setPassword(e.target.value)}
    className={`w-full px-4 py-2 rounded-lg border ${
      isDark
        ? "bg-gray-900 border-gray-700 text-white"
        : "bg-white border-gray-300"
    }`}
  />

  {/* Confirm Password */}
  <input
    type="password"
    placeholder="Confirm Password"
    value={confirmPassword}
    required
    onChange={(e) => setConfirmPassword(e.target.value)}
    className={`w-full px-4 py-2 rounded-lg border ${
      isDark
        ? "bg-gray-900 border-gray-700 text-white"
        : "bg-white border-gray-300"
    }`}
  />

  {/* Button */}
  <button
    type="submit"
    disabled={loading}
    className={`w-full flex items-center justify-center gap-2 py-2 rounded-lg ${
      loading
        ? "bg-gray-500"
        : isDark
        ? "bg-gray-700 hover:bg-gray-600"
        : "bg-blue-500 hover:bg-blue-600 text-white"
    }`}
  >
    {loading ? "Resetting..." : "Reset Password"}
  </button>
</form>
      </div>
    </div>
  );
}

export default ResetPassword;

