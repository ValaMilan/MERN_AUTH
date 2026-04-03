import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { context } from "../main";
import { useContext, useState, useEffect } from "react";

function Register() {
  const { setIsAuthenticated, setUser } = useContext(context);
  const navigateTo = useNavigate();

  const [isDark, setIsDark] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit } = useForm();

 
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

  const handleRegister = async (data) => {
    setLoading(true);
    data.phone = `+91${data.phone}`;

    try {
      const res = await axios.post(
        "http://localhost:4000/api/v1/user/register",
        data,
        {
          withCredentials: true,
          headers: { "Content-type": "application/json" },
        }
      );

      toast.success(res.data.message);

      navigateTo(`/otp-verification/${data.email}/${data.phone}`);
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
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
          <h2 className="text-3xl font-bold">Create Account </h2>
          <p className="text-sm opacity-70">Register to get started</p>
        </div>

        <form
          className="space-y-4"
          onSubmit={handleSubmit(handleRegister)}
        >
        
          <input
            {...register("name")}
            placeholder="Name"
            required
            className={`w-full px-4 py-2 rounded-lg border ${
              isDark
                ? "bg-gray-900 border-gray-700 text-white"
                : "bg-white border-gray-300"
            }`}
          />

        
          <input
            {...register("email")}
            type="email"
            placeholder="Email"
            required
            className={`w-full px-4 py-2 rounded-lg border ${
              isDark
                ? "bg-gray-900 border-gray-700 text-white"
                : "bg-white border-gray-300"
            }`}
          />

         
          <div className="flex gap-2">
            <span className="px-3 py-2 bg-gray-200 rounded-lg">+91</span>
            <input
              {...register("phone")}
              placeholder="Phone"
              required
              className="w-full px-4 py-2 rounded-lg border"
            />
          </div>

         
          <div className="relative">
            <input
              {...register("password")}
              type={showPassword ? "text" : "password"}
              placeholder="Password" 
              required
              className={`w-full px-4 py-2 rounded-lg border pr-12 ${
                isDark
                  ? "bg-gray-900 border-gray-700 text-white"
                  : "bg-white border-gray-300"
              }`}
            />
            <span
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-2 cursor-pointer"
            >
              {showPassword ? "🙈" : "👁️"}
            </span>
          </div>

         
          <div>
            <p className="text-sm mb-1">Verification Method</p>
            <div className="flex gap-4">
              <label>
                <input
                  type="radio"
                  value="email"
                  {...register("verificationMethod")}
                  required
                />{" "}
                Email
              </label>
              <label>
                <input
                  type="radio"
                  value="phone"
                  {...register("verificationMethod")}
                  required
                />{" "}
                Phone
              </label>
            </div>
          </div>

        
          <button
            disabled={loading}
            className={`w-full py-2 rounded-lg ${
              loading
                ? "bg-gray-500"
                : isDark
                ? "bg-gray-700 hover:bg-gray-600"
                : "bg-blue-500 hover:bg-blue-600 text-white"
            }`}
          >
            {loading ? "Registering..." : "Register"}
          </button>
        </form>

        <p className="text-center text-sm mt-4 opacity-70">
          Already have an account?{" "}
          <span
            onClick={() => navigateTo("/login")}
            className="cursor-pointer underline"
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}

export default Register;