"use client";

import { useState } from "react";
import { MdOutlineClose, MdVisibility, MdVisibilityOff } from "react-icons/md";
import SignUpModal from "./SignUpModal";
import ForgotModal from "./ForgotModal";
import { signInWithEmailAndPassword, signInAnonymously } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useRouter } from "next/navigation";

export default function LoginModal({ onClose, redirectTo = "/for-you" }) {

  const [view, setView] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const router = useRouter();

  async function handleLogin(e) {
    e.preventDefault();

    setError("");

    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password,
      );

      console.log("Logged in:", userCredential.user);

      onClose();
      router.push(redirectTo);

    } catch (error) {
      setError("Invalid email or password.");
    }
  }

  async function handleGuestLogin() {
    try {
      const userCredential = await signInAnonymously(auth);

      console.log("Guest logged in:", userCredential.user);

      onClose();
      router.push(redirectTo);
      
    } catch (error) {
      console.log("Guest login error:", error.message);
    }
  }

  if (view === "signup") {
    return <SignUpModal onClose={onClose} setView={setView} />;
  }

  if (view === "forgot") {
    return <ForgotModal onClose={onClose} setView={setView} />;
  }

  return (
    <main className="modal__overlay">
      <div className="modal">
        <button className="close__modal" onClick={onClose}>
          <MdOutlineClose />
        </button>
        <h3 className="modal__title">Log into Summarist</h3>
        <div className="account__logins">
          <button className="guest__login" onClick={handleGuestLogin}>
            Login as a Guest
          </button>
          <div className="login__separator">
            <span className="login__separator--text">or</span>
          </div>
          <button className="guest__login">Login with Google</button>
          <div className="login__separator">
            <span className="login__separator--text">or</span>
          </div>
          <form className="login__form" onSubmit={handleLogin}>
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
            {error && <p>{error}</p>}
            <button className="login__password--btn" type="button" onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? <MdVisibilityOff /> : <MdVisibility />}
            </button>
            <button className="login__btn">Login</button>
          </form>
        </div>
        <div className="forgot__password" onClick={() => setView("forgot")}>
          Forgot your password?
        </div>
        <div className="create__account" onClick={() => setView("signup")}>
          Don't have an account?
        </div>
      </div>
    </main>
  );
}
