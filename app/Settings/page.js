"use client"

import { useAuth } from "@/components/AuthProvider";
import LoginModal from "@/components/LoginModal";
import Link from "next/link";
import { useState } from "react";
import SearchBar from "@/components/SearchBar";
import Sidebar from "@/components/Sidebar";


export default function Settings() {
  const [showModal, setShowModal] = useState(false);

  const { user } = useAuth();

  return (
    <main>
    {showModal && <LoginModal onClose={() => setShowModal(false)} redirectTo="" />}
      <div className="wrapper">
        <SearchBar />

        <div className="desktop__sidebar">
          <Sidebar />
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