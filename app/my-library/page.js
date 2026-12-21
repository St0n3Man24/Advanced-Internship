"use client";

import { CiBookmark } from "react-icons/ci";
import { FaMagnifyingGlass, FaRegStar } from "react-icons/fa6";
import { FiLogOut } from "react-icons/fi";
import { GoGear } from "react-icons/go";
import { HiOutlineQuestionMarkCircle } from "react-icons/hi2";
import { PiHouseLine } from "react-icons/pi";
import { RiBallPenLine } from "react-icons/ri";
import Link from "next/link";
import { LuClock3 } from "react-icons/lu";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useState, useEffect } from "react";
import { useAuth } from "@/components/AuthProvider";
import LoginModal from "@/components/LoginModal";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { usePathname } from "next/navigation";

export default function MyLibrary() {
  const [showModal, setShowModal] = useState(false);
  const [savedBooks, setSavedBooks] = useState([]);
  const [loadingState, setLoadingState] = useState(true);
  const [finishedBooks, setFinishedBooks] = useState([]);
  const [finishedLoading, setFinishedLoading] = useState(true);

  const { user, loading } = useAuth();
  const pathname = usePathname();

  async function handleLogout() {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Logout error:", error);
    }
  }

  useEffect(() => {
    if (loading) return;

    if (!user) {
      setSavedBooks([]);
      setFinishedBooks([]);
      setLoadingState(false);
      setFinishedLoading(false);
      return;
    }

    setLoadingState(true);
    setFinishedLoading(true);

    const libraryRef = collection(db, "users", user.uid, "library");
    const finishedRef = collection(db, "users", user.uid, "finished");

    let savedTimer;
    let finishedTimer;

    const unsubscribe = onSnapshot(
      libraryRef,
      (snapshot) => {
        const books = snapshot.docs.map((doc) => ({
          ...doc.data(),
          id: doc.id,
        }));

        setSavedBooks(books);
        clearTimeout(savedTimer);

        savedTimer = setTimeout(() => {
          setLoadingState(false);
        }, 1000);
      },
      (error) => {
        console.error("Error retrieving saved books:", error);
        setLoadingState(false);
      },
    );

    const finishedUnsubscribe = onSnapshot(
      finishedRef,
      (snapshot) => {
        const books = snapshot.docs.map((doc) => ({
          ...doc.data(),
          id: doc.id,
        }));

        setFinishedBooks(books);
        clearTimeout(finishedTimer);

        finishedTimer = setTimeout(() => {
          setFinishedLoading(false);
        }, 1000);
      },
      (error) => {
        console.error("Error retrieving finished books:", error);
      },
    );

    return () => {
      unsubscribe();
      finishedUnsubscribe();
      clearTimeout(savedTimer);
      clearTimeout(finishedTimer);
    };
  }, [user, loading]);

  return (
    <main>
      {showModal && (
        <LoginModal onClose={() => setShowModal(false)} redirectTo="" />
      )}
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
                <div
                  className={`sidebar__link--line ${pathname === "/for-you" ? "active--tab" : ""}`}
                ></div>
                <div className="sidebar__icon--wrapper">
                  <PiHouseLine className="sidebar__icon" />
                </div>
                <div className="sidebar__link--text">For you</div>
              </Link>
              <Link className="sidebar__link--wrapper" href="/my-library">
                <div
                  className={`sidebar__link--line ${pathname === "/my-library" ? "active--tab" : ""}`}
                ></div>
                <div className="sidebar__icon--wrapper">
                  <CiBookmark className="sidebar__icon" />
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
                <div
                  className={`sidebar__link--line ${pathname === "/Settings" ? "active--tab" : ""}`}
                ></div>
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
                href=""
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
        <div className="row">
          {loading ? (
            <div className="container">
              <div className="for-you__title">Saved Books</div>
              <div className="for-you__recommended--books">
                <div className="for-you__recommended--books-link">
                  <figure className="book__image--wrapper">
                    <div className="book__image-skeleton"></div>
                  </figure>
                  <div className="recommended__book--title-skeleton"></div>
                  <div className="recommended__book--author-skeleton"></div>
                  <div className="recommended__book--sub-title-skeleton"></div>
                  <div className="recommended__book--details-wrapper">
                    <div className="recommended__book--details-skeleton"></div>
                  </div>
                </div>
              </div>
              <div className="for-you__title">Finished</div>
              <div className="for-you__recommended--books">
                <div className="for-you__recommended--books-link">
                  <figure className="book__image--wrapper">
                    <div className="book__image-skeleton"></div>
                  </figure>
                  <div className="recommended__book--title-skeleton"></div>
                  <div className="recommended__book--author-skeleton"></div>
                  <div className="recommended__book--sub-title-skeleton"></div>
                  <div className="recommended__book--details-wrapper">
                    <div className="recommended__book--details-skeleton"></div>
                  </div>
                </div>
              </div>
            </div>
          ) : user ? (
            <div className="container">
              <div className="for-you__title">Saved Books</div>
              <div className="for-you__sub-title">
                {savedBooks.length} items
              </div>
              {loadingState ? (
                <div className="for-you__recommended--books">
                  <div className="for-you__recommended--books-link">
                    <figure className="book__image--wrapper">
                      <div className="book__image-skeleton"></div>
                    </figure>
                    <div className="recommended__book--title-skeleton"></div>
                    <div className="recommended__book--author-skeleton"></div>
                    <div className="recommended__book--sub-title-skeleton"></div>
                    <div className="recommended__book--details-wrapper">
                      <div className="recommended__book--details-skeleton"></div>
                    </div>
                  </div>
                </div>
              ) : savedBooks.length === 0 ? (
                <div className="finished__books--wrapper">
                  <div className="finished__books--title">
                    Save your favorite books here!
                  </div>
                  <div className="finished__books--sub-title">
                    When you save a book, it will appear here.
                  </div>
                </div>
              ) : (
                <div className="for-you__recommended--books">
                  {savedBooks.map((book) => (
                    <Link
                      className="for-you__recommended--books-link"
                      href={`/book/${book.id}`}
                      key={book.id}
                    >
                      <figure className="book__image--wrapper">
                        <img
                          className="book__image"
                          src={book.imageLink}
                          alt={book.title}
                        />
                      </figure>
                      <div className="recommended__book--title">
                        {book.title}
                      </div>
                      <div className="recommended__book--author">
                        {book.author}
                      </div>
                      <div className="recommended__book--sub-title">
                        {book.subTitle}
                      </div>
                      <div className="recommended__book--details-wrapper">
                        <div className="recommended__book--details">
                          <LuClock3 className="recommended__book--details-icon" />
                          <div className="recommended__book--details-text">
                            03:22
                          </div>
                        </div>
                        <div className="recommended__book--details">
                          <FaRegStar className="recommended__book--details-icon" />
                          <div className="recommended__book--details-text">
                            {book.averageRating}
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
              <div className="for-you__title">Finished</div>
              <div className="for-you__sub-title">
                {finishedBooks.length} items
              </div>
              {finishedLoading ? (
                <div className="for-you__recommended--books">
                  <div className="for-you__recommended--books-link">
                    <figure className="book__image--wrapper">
                      <div className="book__image-skeleton"></div>
                    </figure>
                    <div className="recommended__book--title-skeleton"></div>
                    <div className="recommended__book--author-skeleton"></div>
                    <div className="recommended__book--sub-title-skeleton"></div>
                    <div className="recommended__book--details-wrapper">
                      <div className="recommended__book--details-skeleton"></div>
                    </div>
                  </div>
                </div>
              ) : finishedBooks.length === 0 ? (
                <div className="finished__books--wrapper">
                  <div className="finished__books--title">
                    There are no finished books yet.
                  </div>
                  <div className="finished__books--sub-title">
                    Books you finish listening to will appear here.
                  </div>
                </div>
              ) : (
                <div className="for-you__recommended--books">
                  {finishedBooks.map((book) => (
                    <Link
                      className="for-you__recommended--books-link"
                      href={`/book/${book.id}`}
                      key={book.id}
                    >
                      <figure className="book__image--wrapper">
                        <img
                          className="book__image"
                          src={book.imageLink}
                          alt={book.title}
                        />
                      </figure>
                      <div className="recommended__book--title">
                        {book.title}
                      </div>
                      <div className="recommended__book--author">
                        {book.author}
                      </div>
                      <div className="recommended__book--sub-title">
                        {book.subTitle}
                      </div>
                      <div className="recommended__book--details-wrapper">
                        <div className="recommended__book--details">
                          <LuClock3 className="recommended__book--details-icon" />
                          <div className="recommended__book--details-text">
                            03:22
                          </div>
                        </div>
                        <div className="recommended__book--details">
                          <FaRegStar className="recommended__book--details-icon" />
                          <div className="recommended__book--details-text">
                            {book.averageRating}
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="container">
              <div className="settings__login--wrapper">
                <img
                  className="settings__login--img"
                  alt="login"
                  src="/login.png"
                />
                <div className="settings__login--text">
                  Log in to your account to see your library.
                </div>
                <button
                  className="btn settings__login--btn"
                  onClick={() => setShowModal(true)}
                >
                  Login
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
