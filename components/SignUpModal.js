"use client";

import { MdOutlineClose, MdVisibility, MdVisibilityOff } from "react-icons/md";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useState } from "react";

export default function SignUpModal({ onClose, setView }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  async function handleSignUp(e) {
    e.preventDefault();

    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      console.log("Account created:", userCredential.user);

      onClose();
    } catch (error) {
      if (error.code === "auth/email-already-in-use") {
        setError("This email is already registered.");
      } else if (error.code === "auth/weak-password") {
        setError("Your password must be at least 8 characters.");
      } else {
        setError("Unable to create your account. Please try again.")
      }
    }
  };

  return (
    <main className="modal__overlay">
      <div className="modal">
        <button className="close__modal" onClick={onClose}>
          <MdOutlineClose />
        </button>
        <h3 className="modal__title">Sign up to Summarist</h3>
        <div className="account__logins">
          <button className="guest__login">Sign up with Google</button>
          <div className="login__separator">
            <span className="login__separator--text">or</span>
          </div>
          <form className="login__form" onSubmit={handleSignUp}>
            <input
              className="login__email"
              placeholder="Email Address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              className="login__password"
              placeholder="Password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
              <button 
                className="login__password--btn" 
                type="button" 
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <MdVisibilityOff /> : <MdVisibility />}
              </button>
            <input
              className="login__password"
              placeholder="Confirm Password"
              type={showPassword ? "text" : "password"}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
              <button 
                className="login__password--btn" 
                type="button" 
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <MdVisibilityOff /> : <MdVisibility />}
              </button>
            {error && <p>{error}</p>}
            <button className="login__btn">Sign up</button>
          </form>
        <div className="create__account" onClick={() => setView("login")}>Already have an account?</div>
        </div>
      </div>
    </main>
  );
};