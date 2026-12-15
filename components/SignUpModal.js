"use client";

import { MdOutlineClose } from "react-icons/md";

export default function SignUpModal({ onClose, setSignUp }) {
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
            <button className="login__btn">Sign up</button>
          </form>
        <div className="create__account" onClick={() => setSignUp(false)}>Already have an account?</div>
        </div>
      </div>
    </main>
  );
};