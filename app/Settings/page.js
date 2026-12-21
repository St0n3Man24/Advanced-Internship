"use client"

import { useAuth } from "@/components/AuthProvider";
import LoginModal from "@/components/LoginModal";
import { auth } from "@/lib/firebase";
import { signOut } from "firebase/auth";
import Link from "next/link";
import { useState } from "react";
import { FaMagnifyingGlass } from "react-icons/fa6";
import { FiLogOut } from "react-icons/fi";
import { GoGear } from "react-icons/go";
import { HiOutlineQuestionMarkCircle } from "react-icons/hi";
import { IoBookmarkOutline } from "react-icons/io5";
import { PiHouseLine } from "react-icons/pi";
import { RiBallPenLine } from "react-icons/ri";
import { usePathname } from "next/navigation";


export default function Settings({ redirectTo }) {
  const [showModal, setShowModal] = useState(false);
  const [sidebarLine, setSidebarLine] = useState(null);

  const { user, loading } = useAuth();
  const pathname = usePathname();

  async function handleLogout() {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Logout error:", error);
    }
  }

  return (
    <main>
    {showModal && <LoginModal onClose={() => setShowModal(false)} redirectTo="" />}
      <div className="wrapper">
        <nav className="search__bar">
          <div className="search__wrapper">
            <div className="search__empty"></div>
            <div className="search__content">
              <div className="search">
                <div className="search__input--wrapper">
                  <input
                    className="search__input"
                    placeholder="Search through books"
                    type="text"
                  />
                  <button className="search__icon">
                    <FaMagnifyingGlass />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </nav>
        <div className="sidebar">
          <div className="sidebar__logo">
            <img className="sidebar__img" alt="logo" src="/logo.png" />
          </div>
          <div className="sidebar__wrapper">
            <div className="sidebar__top">
              <Link className="sidebar__link--wrapper" href="/for-you">
                <div className={`sidebar__link--line ${pathname === "/for-you" ? "active--tab" : ""}`}></div>
                <div className="sidebar__icon--wrapper">
                  <PiHouseLine className="sidebar__icon" />
                </div>
                <div className="sidebar__link--text">For you</div>
              </Link>
              <Link className="sidebar__link--wrapper" href="/my-library">
                <div className={`sidebar__link--line ${pathname === "/my-library" ? "active--tab" : ""}`}></div>
                <div className="sidebar__icon--wrapper">
                  <IoBookmarkOutline className="sidebar__icon" />
                </div>
                <div className="sidebar__link--text">My Library</div>
              </Link>
              <Link className="sidebar__link--wrapper" href="">
                <div className="sidebar__link--line"></div>
                <div className="sidebar__icon--wrapper">
                  <RiBallPenLine className="sidebar__icon" />
                </div>
                <div className="sidebar__link--text">Highlights</div>
              </Link>
              <Link className="sidebar__link--wrapper" href="">
                <div className="sidebar__link--line"></div>
                <div className="sidebar__icon--wrapper">
                  <FaMagnifyingGlass className="sidebar__icon" />
                </div>
                <div className="sidebar__link--text">Search</div>
              </Link>
            </div>
            <div className="sidebar__bottom">
              <Link className="sidebar__link--wrapper" href="/Settings">
                <div className={`sidebar__link--line ${pathname === "/Settings" ? "active--tab" : ""}`}></div>
                <div className="sidebar__icon--wrapper">
                  <GoGear className="sidebar__icon" />
                </div>
                <div className="sidebar__link--text">Settings</div>
              </Link>
              <Link className="sidebar__link--wrapper" href="">
                <div className="sidebar__link--line"></div>
                <div className="sidebar__icon--wrapper">
                  <HiOutlineQuestionMarkCircle className="sidebar__icon" />
                </div>
                <div className="sidebar__link--text">Help & Support</div>
              </Link>
              <Link 
                className="sidebar__link--wrapper" 
                href="#" 
                onClick={(e) => {
                  e.preventDefault();
                  handleLogout();
                }}
              >
                <div className="sidebar__link--line"></div>
                <div className="sidebar__icon--wrapper">
                  <FiLogOut className="sidebar__icon" />
                </div>
                <div className="sidebar__link--text">Logout</div>
              </Link>
            </div>
          </div>
        </div>
        {user ? (
          <div className="container">
            <div className="row">
              <div className="section__title page__title">Settings</div>
              <div className="setting__content">
                <div className="settings__sub-title">Your Subscription Plan</div>
                <div className="settings__text">basic</div>
                <Link className="btn settings__upgrade--btn" href="/choose-plan">Upgrade to Premium</Link>
              </div>
              <div className="setting__content">
                <div className="settings__sub-title">Email</div>
                <div className="settings__text">{user.email || "Guest"}</div>
              </div>
            </div>
          </div>
        ) : (
          <div className="container">
            <div className="row">
              <div className="section__title page__title">Settings</div>
              <div className="settings__login--wrapper">
                <img className="settings__login--img" alt="login" src="/login.png" />
                <div className="settings__login--text">Log in to your account to see your library.</div>
                <button 
                  className="btn settings__login--btn" 
                  onClick={() => setShowModal(true)}
                >
                  Login
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
};