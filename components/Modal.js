import { MdOutlineClose } from "react-icons/md";

export default function Modal() {
  return (
    <main>
      <div className="modal">
        <h2 className="modal__title">Log into Summarist</h2>
        <div>
          <button className="guest__login">
            Login as a Guest
          </button>
          <div className="login__separator">
            <span className="login__separator--text">
              or
            </span>
          </div>
          <button className="guest__login">
            Login with Google
          </button>
          <div className="login__separator">
            <span className="login__separator--text">
              or
            </span>
          </div>
          <form className="login__form">
            <input className="login__email" placeholder="Email Address" type="email">
            </input>
            <input className="login__password" placeholder="Password" type="password">
            </input>
            <button className="login__btn">
              Login
            </button>
          </form>
        </div>
        <div className="forgot__password">
          Forgot your password?
        </div>
        <div className="create__account">
          Don't have an account?
        </div>
        <div className="close__modal">
          <MdOutlineClose />
        </div>
      </div>
    </main>
  );
};