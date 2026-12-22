"use client";

import { FaMagnifyingGlass, FaRegStar } from "react-icons/fa6";
import { CiBookmark } from "react-icons/ci";
import { PiHouseLine } from "react-icons/pi";
import { RiBallPenLine } from "react-icons/ri";
import { GoGear } from "react-icons/go";
import { HiOutlineQuestionMarkCircle } from "react-icons/hi2";
import { FiLogOut } from "react-icons/fi";
import { FaCirclePlay } from "react-icons/fa6";
import { LuClock3 } from "react-icons/lu";
import axios from "axios";
import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import Link from "next/link";

export default function ForYou() {
  const [recommendedBooks, setRecommendedBooks] = useState([]);
  const [suggestedBooks, setSuggestedBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState([]);
  const [loading, setLoading] = useState(true);

  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    setLoading(true);

    async function selectedBook() {
      const data = await axios.get(`https://us-central1-summaristt.cloudfunctions.net/getBooks?status=selected`);
      setSelectedBook(data.data);
    };
    setTimeout(() => {
      selectedBook();
      setLoading(false);
    }, 1000)

    async function recommendedBooks() {
      const data = await axios.get(`https://us-central1-summaristt.cloudfunctions.net/getBooks?status=recommended`);
      setRecommendedBooks(data.data);
    };
    setTimeout(() => {
      recommendedBooks();
      setLoading(false);
    }, 1000)

    async function suggestedBooks() {
      const data = await axios.get(`https://us-central1-summaristt.cloudfunctions.net/getBooks?status=suggested`);
      setSuggestedBooks(data.data);
    };
    setTimeout(() => {
      suggestedBooks();
      setLoading(false);
    }, 1000)
  }, []);

  async function handleLogout() {
      try {
        await signOut(auth);

        router.push("/");

      } catch (error) {
        console.error("Logout error:", error);
      }
    }

  return (
    <main>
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
                <div className={`sidebar__link--line ${pathname === "/for-you" && "active--tab"}`}></div>
                <div className="sidebar__icon--wrapper">
                  <PiHouseLine className="sidebar__icon" />
                </div>
                <div className="sidebar__link--text">For you</div>
              </Link>
              <Link className="sidebar__link--wrapper" href="/my-library">
                <div className={`sidebar__link--line ${pathname === "/my-library" && "active--tab"}`}></div>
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
                <div className={`sidebar__link--line ${pathname === "/Settings" && "active--tab"}`}></div>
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
        <div className="row">
          <div className="container">
            <div className="for-you__wrapper">
              <div className="for-you__title">Selected Just For You</div>
              {loading ? (
                <div className="selected__book">
                  <div className="selected__book--sub-title-skeleton"></div>
                  <div className="selected__book--line"></div>
                  <div className="selected__book--content">
                    <div className="book__image--wrapper">
                      <div className="book__image-skeleton"></div>
                    </div>
                    <div className="selected__book--text">
                      <div className="selected__book--title-skeleton"></div>
                      <div className="selected__book--author-skeleton"></div>
                      <div className="selected__book--duration-wrapper">
                        <FaCirclePlay     className="selected__book--duration-icon" />
                        <div className="selected__book--duration-skeleton"></div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                selectedBook.map((book) => (
                  <Link className="selected__book" href={`/book/${book.id}`} key={book.id}>
                    <div className="selected__book--sub-title">
                      {book.subTitle}
                    </div>
                    <div className="selected__book--line"></div>
                    <div className="selected__book--content">
                      <figure className="book__image--wrapper">
                        <img className="book__image" src={book.imageLink} alt="book" />
                      </figure>
                      <div className="selected__book--text">
                        <div className="selected__book--title">{book.title}</div>
                        <div className="selected__book--author">{book.author}</div>
                        <div className="selected__book--duration-wrapper">
                          <FaCirclePlay     className="selected__book--duration-icon" />
                          <div className="selected__book--duration">3 min 23 secs</div>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))
              )}
              <section className="recommended">
                <div className="for-you__title">Recommended For You</div>
                <div className="for-you__sub-title">We think you'll like these</div>
                <div className="for-you__recommended--books">
                  {loading ? (
                    Array.from({ length: 5 }).map((_, index) => (
                      <div className="for-you__recommended--books-link" key={index}>
                        <div className="book__image--wrapper">
                          <div className="book__image-skeleton"></div>
                        </div>
                        <div className="recommended__book--title-skeleton"></div>
                        <div className="recommended__book--author-skeleton"></div>
                        <div className="recommended__book--sub-title-skeleton"></div>
                        <div className="recommended__book--details-wrapper">
                          <div className="recommended__book--details">
                            <LuClock3 className="recommended__book--details-icon" />
                            <div className="recommened__book--details-text-skeleton"></div>
                          <div className="recommended__book--details">
                            <FaRegStar className="recommended__book--details-icon" />
                            <div className="recommened__book--details-text-skeleton"></div>
                          </div>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    recommendedBooks.slice(0, 5).map((book) => (
                      <Link className="for-you__recommended--books-link" href={`/book/${book.id}`} key={book.id}>
                        {book.subscriptionRequired && (
                          <div className="book__subscription">Premium</div>
                        )}
                        <figure className="book__image--wrapper">
                          <img className="book__image" src={book.imageLink} alt="book" />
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
                            <div className="recommened__book--details-text">
                              03:24
                            </div>
                          </div>
                          <div className="recommended__book--details">
                            <FaRegStar className="recommended__book--details-icon" />
                            <div className="recommened__book--details-text">
                              {book.averageRating}
                            </div>
                          </div>
                        </div>
                      </Link>
                    ))
                  )}
                </div>
              </section>
              <section className="suggested">
                <div className="for-you__title">Suggested Books</div>
                <div className="for-you__sub-title">Browse these books</div>
                <div className="for-you__recommended--books">
                  {loading ? (
                    Array.from({ length: 5 }).map((_, index) => (
                      <div className="for-you__recommended--books-link" key={index}>
                        <div className="book__image--wrapper">
                          <div className="book__image-skeleton"></div>
                        </div>
                        <div className="recommended__book--title-skeleton"></div>
                        <div className="recommended__book--author-skeleton"></div>
                        <div className="recommended__book--sub-title-skeleton"></div>
                        <div className="recommended__book--details-wrapper">
                          <div className="recommended__book--details">
                            <LuClock3 className="recommended__book--details-icon" />
                            <div className="recommened__book--details-text-skeleton"></div>
                          <div className="recommended__book--details">
                            <FaRegStar className="recommended__book--details-icon" />
                            <div className="recommened__book--details-text-skeleton"></div>
                          </div>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    suggestedBooks.slice(0, 5).map((book) => (
                      <Link className="for-you__recommended--books-link" href={`/book/${book.id}`} key={book.id}>
                        {book.subscriptionRequired && (
                          <div className="book__subscription">Premium</div>
                        )}
                        <figure className="book__image--wrapper">
                          <img className="book__image" src={book.imageLink} alt="book" />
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
                            <div className="recommened__book--details-text">
                              03:24
                            </div>
                          </div>
                          <div className="recommended__book--details">
                            <FaRegStar className="recommended__book--details-icon" />

                            <div className="recommened__book--details-text">
                              {book.averageRating}
                            </div>
                          </div>
                        </div>
                      </Link>
                    ))
                  )}
                </div>
              </section>
            </div>
          </div>
        </div>
      </div> 
    </main>
  );
};