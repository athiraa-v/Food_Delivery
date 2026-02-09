import React, { useState } from "react";

function Signin({ close }) {
  const [isLogin, setIsLogin] = useState(true);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});

  // ------------------ VALIDATION ------------------
  const validate = () => {
    let err = {};

    if (!isLogin && !formData.name.trim()) {
      err.name = "Name is required";
    }

    if (!formData.email.trim()) {
      err.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      err.email = "Enter a valid email";
    }

    if (!formData.password.trim()) {
      err.password = "Password is required";
    } else if (formData.password.length < 6) {
      err.password = "Password must be at least 6 characters";
    }

    setErrors(err);

    return Object.keys(err).length === 0;
  };

  // ------------------ FORM SUBMIT ------------------
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      alert(isLogin ? "Login Successful!" : "Account Created Successfully!");

      setFormData({ name: "", email: "", password: "" });
      close();
    }
  };

  // ------------------ FORGOT PASSWORD ------------------
  const handleForgot = () => {
    const email = prompt("Enter your email to reset password:");

    if (!email) return;

    if (!/\S+@\S+\.\S+/.test(email)) {
      alert("Enter a valid email.");
      return;
    }

    alert("Reset link sent to your email!");
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-[999] px-4">
      {/* POPUP */}
      <div className="bg-white w-full max-w-md p-6 rounded-xl shadow-xl relative animate-fadeIn">

        {/* Close Button */}
        <button
          onClick={close}
          className="absolute top-3 right-3 text-xl font-bold"
        >
          ✖
        </button>

        {/* Title */}
        <h2 className="text-2xl font-bold text-center mb-4">
          {isLogin ? "Login" : "Create Account"}
        </h2>

        {/* FORM */}
        <form className="space-y-4" onSubmit={handleSubmit}>
          {/* NAME (Signup only) */}
          {!isLogin && (
            <div>
              <input
                type="text"
                placeholder="Name"
                className="w-full p-3 border rounded-lg"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-1">{errors.name}</p>
              )}
            </div>
          )}

          {/* EMAIL */}
          <div>
            <input
              type="email"
              placeholder="Email"
              className="w-full p-3 border rounded-lg"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email}</p>
            )}
          </div>

          {/* PASSWORD */}
          <div>
            <input
              type="password"
              placeholder="Password"
              className="w-full p-3 border rounded-lg"
              value={formData.password}
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
            />
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">{errors.password}</p>
            )}
          </div>

          {/* FORGOT PASSWORD */}
          {isLogin && (
            <p
              className="text-right text-blue-600 cursor-pointer text-sm"
              onClick={handleForgot}
            >
              Forgot Password?
            </p>
          )}

          {/* SUBMIT BUTTON */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg mt-2 hover:bg-blue-700 transition"
          >
            {isLogin ? "Login" : "Sign Up"}
          </button>
        </form>

        {/* Toggle Login/Signup */}
        <p className="text-center mt-4">
          {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
          <span
            className="text-blue-600 cursor-pointer"
            onClick={() => setIsLogin(!isLogin)}
          >
            {isLogin ? "Sign Up" : "Login"}
          </span>
        </p>
      </div>
    </div>
  );
}

export default Signin;
