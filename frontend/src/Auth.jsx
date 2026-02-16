import { useState } from "react";
import axios from "axios";

function Auth() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState("signup");

  const signup = async () => {
    await axios.post("http://localhost:5000/api/auth/signup", {
      name,
      email,
      password,
    });
    alert("Signup Successful");
  };

  const login = async () => {
    const res = await axios.post("http://localhost:5000/api/auth/login", {
      email,
      password,
    });
    alert(res.data.message);
  };

  return (
    <div className="bg-white p-8 rounded-2xl shadow-xl w-[350px]">
      <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
        {mode === "signup" ? "Create Account" : "Welcome Back"}
      </h2>

      {mode === "signup" && (
        <input
          type="text"
          placeholder="Name"
          className="w-full p-3 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          onChange={(e) => setName(e.target.value)}
        />
      )}

      <input
        type="email"
        placeholder="Email"
        className="w-full p-3 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        className="w-full p-3 mb-6 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button
        onClick={mode === "signup" ? signup : login}
        className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
      >
        {mode === "signup" ? "Sign Up" : "Login"}
      </button>

      <p className="text-center text-sm mt-4 text-gray-600">
        {mode === "signup" ? "Already have an account?" : "New here?"}
        <button
          className="text-indigo-600 font-semibold ml-1"
          onClick={() =>
            setMode(mode === "signup" ? "login" : "signup")
          }
        >
          {mode === "signup" ? "Login" : "Sign Up"}
        </button>
      </p>
    </div>
  );
}

export default Auth;