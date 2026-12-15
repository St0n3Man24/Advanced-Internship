"use client";

import { MdOutlineClose } from "react-icons/md";

export default function ForgotModal({ onClose, setSignUp }) {
  return (
    <main>
      <main className="modal__overlay">
        <div className="modal">
          <button className="close__modal" onClick={onClose}>
            <MdOutlineClose />
          </button>
          <h3 className="modal__title">Reset your password</h3>
          <form className="login__form">
            <input
              className="login__email"
              placeholder="Email Address"
              type="email"
            ></input>
            <button className="login__btn">Reset password</button>
          </form>
        <div className="create__account" onClick={() => setSignUp(false)}>Go to login</div>
        </div>
      </main>
    </main>
  );
};