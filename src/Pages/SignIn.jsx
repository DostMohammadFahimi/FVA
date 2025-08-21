import { useContext, useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import bg from "../assets/signin.png";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { userDataContext } from "../context/UserContext";

const SignIn = () => {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  // eslint-disable-next-line no-unused-vars
  const { serverUrl, userData, setUserData } = useContext(userDataContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const handleSignIn = async (e) => {
    e.preventDefault();
    setErr("");
    setLoading(true);
    try {
      let result = await axios.post(
        `${serverUrl}/api/auth/signin`,
        {
          email,
          password,
        },
        { withCredentials: true }
      );
      setUserData(result.data);
      navigate('/')
      setLoading(false);
    } catch (error) {
      console.log(error);
      setUserData(null)
      setLoading(false);
      setErr(error.response.data.message);
    }
  };
  return (
    <div
      className="w-full h-screen bg-cover bg-center flex justify-center items-center"
      style={{ backgroundImage: `url(${bg})` }}
    >
      <form
        onSubmit={handleSignIn}
        className="w-[90%] max-w-[450px] bg-white/10 backdrop-blur-lg shadow-2xl 
            rounded-2xl px-8 py-10 flex flex-col gap-6 animate-fadeIn"
      >
        {/* Title */}
        <h1 className="text-white text-3xl font-bold text-center">
          Sign In to{" "}
          <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
            Virtual Assistant
          </span>
        </h1>

        {/* Email */}
        <input
          type="email"
          required
          onChange={(e) => setEmail(e.target.value)}
          value={email}
          placeholder="Enter Your Email"
          className="w-full h-[55px] px-5 text-white text-lg bg-white/5 border border-white/40 rounded-full outline-none placeholder-gray-300 focus:border-blue-400 transition duration-300"
        />

        {/* Password */}
        <div className="relative w-full">
          <input
            type={showPassword ? "text" : "password"}
            required
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            placeholder="Enter Your Password"
            className="w-full h-[55px] px-5 pr-14 text-white text-lg bg-white/5 border border-white/40 rounded-full outline-none placeholder-gray-300 focus:border-blue-400 transition duration-300"
          />
          {showPassword ? (
            <FaEyeSlash
              className="absolute top-1/2 right-5 -translate-y-1/2 text-white text-xl cursor-pointer hover:text-blue-300 transition"
              onClick={() => setShowPassword(false)}
            />
          ) : (
            <FaEye
              className="absolute top-1/2 right-5 -translate-y-1/2 text-white text-xl cursor-pointer hover:text-blue-300 transition"
              onClick={() => setShowPassword(true)}
            />
          )}
        </div>
        {err.length > 0 && <p className="text-red-500 text-[17px]">*{err}</p>}

        {/* Submit Button */}
        <button
          className="w-full h-[55px] bg-gradient-to-r from-blue-500 to-cyan-400 text-white text-lg font-semibold rounded-full shadow-lg hover:shadow-cyan-500/50 hover:scale-[1.02] transition-all duration-300"
          disabled={loading}
        >
          {loading ? "loading..." : "Sign In"}
        </button>

        {/* Link */}
        <p
          className="text-gray-300 text-[18px] text-center cursor-pointer"
          onClick={() => navigate("/signup")}
        >
          Want to create a new account?{" "}
          <a
            href="/signup"
            className="text-blue-300 hover:underline hover:text-blue-400 transition"
          >
            Sign Up
          </a>
        </p>
      </form>
    </div>
  );
};

export default SignIn;
