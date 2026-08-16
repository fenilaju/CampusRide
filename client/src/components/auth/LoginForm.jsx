import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../../services/auth";
import { useAuth } from "../../context/AuthContext";
import { Eye, EyeOff, Bus } from "lucide-react";

function LoginForm({ title }) {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
  const navigate = useNavigate();
const { login } = useAuth();
const handleLogin = async (e) => {
  e.preventDefault();

  const response = await loginUser(email, password);

  

  if (!response.success) {
    alert(response.message);
    return;
  }

  login({
    token: response.token,
    ...response.user,
  });

  if (response.user.role === "student") {
    navigate("/student-dashboard");
 } else if (response.user.role === "driver") {
  navigate("/driver-dashboard");
} else if (response.user.role === "admin") {
  navigate("/admin-dashboard");
} else {
  navigate("/");
}
};

  return (
    <div className="min-h-screen bg-slate-100 flex">

      {/* Left Side */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-blue-600 to-indigo-700 text-white items-center justify-center p-12">

        <div>

          <div className="flex items-center gap-3 mb-8">
            <Bus size={40} />
            <h1 className="text-4xl font-bold">
              CampusRide
            </h1>
          </div>

          <h2 className="text-5xl font-bold leading-tight">
            Smart College
            <br />
            Bus Tracking
          </h2>

          <p className="mt-8 text-blue-100 text-lg leading-8 max-w-md">
            Track buses in real-time, know the ETA, and enjoy a smarter
            transportation experience inside your campus.
          </p>

        </div>

      </div>

      {/* Right Side */}
      <div className="flex-1 flex items-center justify-center px-6">

        <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-8">

          <h2 className="text-3xl font-bold text-slate-800 text-center">
            {title}
          </h2>

          <p className="text-center text-slate-500 mt-2">
            Welcome back 👋
          </p>

          <form onSubmit={handleLogin} className="mt-8 space-y-5">

            <div>
              <label className="block mb-2 font-medium">
                Email
              </label>

           <input
  type="email"
  placeholder="Enter your email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
/>
            </div>

            <div>

              <label className="block mb-2 font-medium">
                Password
              </label>

              <div className="relative">

               <input
  type={showPassword ? "text" : "password"}
  placeholder="Enter your password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
  className="w-full border rounded-lg px-4 py-3 pr-12 focus:ring-2 focus:ring-blue-500 outline-none"
/>

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-3 text-gray-500"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>

              </div>

            </div>

            <div className="flex justify-between items-center text-sm">

              <label className="flex items-center gap-2">
                <input type="checkbox" />
                Remember Me
              </label>

              <button
                type="button"
                className="text-blue-600 hover:underline"
              >
                Forgot Password?
              </button>

            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Login
            </button>

          </form>

        </div>

      </div>

    </div>
  );
}

export default LoginForm;