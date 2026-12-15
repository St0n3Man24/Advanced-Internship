"use client";

import { useState } from "react";
import { MdOutlineClose } from "react-icons/md";
import SignUpModal from "./SignUpModal";
import ForgotModal from "./ForgotModal";

export default function LoginModal({ onClose }) {
  const [signUp, setSignUp] = useState(false);
  const [view, setView] = useState("login");

  if (view === "signup") {
    <SignUpModal onClose={onClose} setView={setView} />
  }

  if (view === "forgot") {
    <ForgotModal onClose={onClose} setView={setView} />
  }

  return (
    <main className="modal__overlay">
      <div className="modal">
        <button className="close__modal" onClick={onClose}>
          <MdOutlineClose />
        </button>
        <h3 className="modal__title">Log into Summarist</h3>
        <div className="account__logins">
          <button className="guest__login">Login as a Guest</button>
          <div className="login__separator">
            <span className="login__separator--text">or</span>
          </div>
          <button className="guest__login">Login with Google</button>
          <div className="login__separator">
            <span className="login__separator--text">or</span>
          </div>
          <form className="login__form">
            <input
              className="login__email"
              placeholder="Email Address"
              type="email"
            ></input>
            <input
              className="login__password"
              placeholder="Password"
              type="password"
            ></input>
            <button className="login__btn">Login</button>
          </form>
        </div>
        <div className="forgot__password" onClick={() => setView("login")}>Forgot your password?</div>
        <div className="create__account" onClick={() => setView("login")}>Don't have an account?</div>
      </div>
    </main>
  );
}
