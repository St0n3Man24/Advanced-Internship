"use client";

import { MdOutlineClose } from "react-icons/md";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useState } from "react";

export default function ForgotModal({ onClose, setView }) {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function handlePasswordReset(e) {
    e.preventDefault();

    setMessage("");
    setError("");

    try {
      await sendPasswordResetEmail(auth, email);

      setMessage("If account email exists, a reset email will be sent.");
    } catch (error) {
      setError("Unable to process your request. Please try again.");
    }
  };

  return (
    <main>
      <main className="modal__overlay">
        <div className="modal">
          <button className="close__modal" onClick={onClose}>
            <MdOutlineClose />
          </button>
          <h3 className="modal__title">Reset your password</h3>
          <form className="login__form" onSubmit={handlePasswordReset}>
            <input
              className="login__email"
              placeholder="Email Address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            {message && <p>{message}</p>}
            {error && <p>{error}</p>}
            <button className="login__btn">Reset password</button>
          </form>
        <div className="create__account" onClick={() => setView("login")}>Go to login</div>
        </div>
      </main>
    </main>
  );
};