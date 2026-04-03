import { useState, useContext, useEffect } from "react";
import axios from "axios";
import { context } from "../main";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

function Login() {
  const { setIsAuthenticated, setUser } = useContext(context);
  const navigateTo = useNavigate();

  const [isDark, setIsDark] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

 
  const [stars] = useState(() =>
    [...Array(40)].map(() => ({
      top: Math.random() * 100,
      left: Math.random() * 100,
    }))
  );


  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light") setIsDark(false);
  }, []);

  
  useEffect(() => {
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.post(
        "http://localhost:4000/api/v1/user/login",
        formData,
        {
          withCredentials: true,
          headers: { "Content-Type": "application/json" },
        }
      );

      toast.success(res.data.message);
      setIsAuthenticated(true);
      setUser(res.data.user);
      navigateTo("/");
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed");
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
        className={`absolute top-10 left-10 w-16 h-16 rounded-full transition-all duration-700 ${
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

     
      <div
        className={`relative z-10 w-full max-w-md p-8 rounded-2xl shadow-2xl backdrop-blur-lg border ${
          isDark
            ? "bg-gray-800/80 border-gray-700 text-white"
            : "bg-white/80 border-gray-200 text-gray-800"
        }`}
      >
      
        <div className="text-center mb-6">
          <h2 className="text-3xl font-bold">Welcome Back 👋</h2>
          <p className="text-sm opacity-70">Login to your account</p>
        </div>

        <form className="space-y-5" onSubmit={handleSubmit}>
          
     
          <div>
            <label className="text-sm">Email</label>
            <input
              required
              value={formData.email}
              onChange={handleChange}
              name="email"
              type="email"
              placeholder="Enter your email"
              className={`w-full mt-1 px-4 py-2 rounded-lg border focus:outline-none ${
                isDark
                  ? "bg-gray-900 border-gray-700 text-white"
                  : "bg-white border-gray-300 text-gray-800"
              }`}
            />
          </div>

          
          <div className="relative">
            <label className="text-sm">Password</label>
            <input
              required
              value={formData.password}
              onChange={handleChange}
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              className={`w-full mt-1 px-4 py-2 rounded-lg border pr-12 focus:outline-none ${
                isDark
                  ? "bg-gray-900 border-gray-700 text-white"
                  : "bg-white border-gray-300 text-gray-800"
              }`}
            />

            <span
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-9 cursor-pointer"
            >
              {showPassword ? "🙈" : "👁️"}
            </span>
          </div>

        
          <div className="text-right">
            <span
              onClick={() => navigateTo("/password/forgot")}
              className="text-sm cursor-pointer underline opacity-70 hover:opacity-100"
            >
              Forgot Password?
            </span>
          </div>

         
          <button
            type="submit"
            disabled={loading}
            className={`w-full flex items-center justify-center gap-2 py-2 rounded-lg font-semibold transition ${
              loading
                ? "bg-gray-500 cursor-not-allowed"
                : isDark
                ? "bg-gray-700 hover:bg-gray-600"
                : "bg-blue-500 hover:bg-blue-600 text-white"
            }`}
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Logging in...
              </>
            ) : (
              "Login"
            )}
          </button>
        </form>

      
        <p className="text-center text-sm mt-4 opacity-70">
          Don’t have an account?{" "}
          <span
            onClick={() => navigateTo("/register")}
            className="cursor-pointer underline"
          >
            Register
          </span>
        </p>
      </div>
    </div>
  );
}

export default Login;

