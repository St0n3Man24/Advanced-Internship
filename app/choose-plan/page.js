"use client"

import { auth } from "@/lib/firebase";
import { signOut } from "firebase/auth";
import Link from "next/link";
import { FaMagnifyingGlass } from "react-icons/fa6";
import { FiLogOut } from "react-icons/fi";
import { GoGear } from "react-icons/go";
import { HiOutlineQuestionMarkCircle } from "react-icons/hi";
import { IoBookmarkOutline } from "react-icons/io5";
import { PiHouseLine } from "react-icons/pi";
import { RiBallPenLine } from "react-icons/ri";
import { useRouter } from "next/navigation";

export default function ChoosePlan({ pathname }) {
  const router = useRouter();

  async function handleLogout() {
    try {
      await signOut(auth);
      router.push("/");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <main>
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
              href="/" 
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
      <div className="plan">
        <div className="plan__header--wrapper">
          <div className="plan__header">
            <div className="plan__title">
              Get unlimited access to many amazing books to read
            </div>
            <div className="plan__sub-title">
              Turn ordinary moments into amazing learning opportunities
            </div>
            <figure className="plan__img--mask">
              <img className="plan__img" alt="pricing" src="/pricing-top.png" />
            </figure>
          </div>
        </div>
        <div className="row"></div>
        <section className="footer"></section>
      </div>
    </main>
  );
};